CREATE OR REPLACE FUNCTION public.handle_module_milestone_credential()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
DECLARE
  v_module_id uuid;
  v_module_title text;
  v_module_xp integer;
  v_course_published boolean;
  v_total integer;
  v_done integer;
  v_passport_id uuid;
  v_hash text;
  v_ref text;
BEGIN
  IF NEW.status <> 'completed' THEN RETURN NEW; END IF;
  IF TG_OP = 'UPDATE' AND OLD.status = 'completed' THEN RETURN NEW; END IF;

  SELECT m.id, m.title, m.xp_reward, c.is_published
  INTO v_module_id, v_module_title, v_module_xp, v_course_published
  FROM public.lessons l
  JOIN public.modules m ON m.id = l.module_id
  JOIN public.courses c ON c.id = m.course_id
  WHERE l.id = NEW.lesson_id;

  IF v_module_id IS NULL THEN RETURN NEW; END IF;
  -- Skip milestone minting for draft/unpublished courses (e.g. simulation
  -- sync stub lessons). Milestones are only meaningful for live curriculum.
  IF COALESCE(v_course_published, false) = false THEN RETURN NEW; END IF;

  SELECT COUNT(*) INTO v_total FROM public.lessons WHERE module_id = v_module_id;
  SELECT COUNT(*) INTO v_done
  FROM public.user_lesson_progress ulp
  JOIN public.lessons l ON l.id = ulp.lesson_id
  WHERE ulp.user_id = NEW.user_id AND l.module_id = v_module_id AND ulp.status = 'completed';

  IF v_done < v_total THEN RETURN NEW; END IF;

  v_passport_id := public.ensure_skill_passport(NEW.user_id);
  v_ref := 'module:' || v_module_id::text || ':user:' || NEW.user_id::text;

  IF EXISTS (
    SELECT 1 FROM public.skill_credentials
    WHERE passport_id = v_passport_id
      AND source = 'module_milestone'
      AND external_reference_id = v_ref
  ) THEN
    RETURN NEW;
  END IF;

  v_hash := encode(
    extensions.digest((v_passport_id::text || v_ref || now()::text)::bytea, 'sha256'),
    'hex'
  );

  INSERT INTO public.skill_credentials (
    passport_id, credential_type, title, issuer, issued_at,
    skills_verified, verification_hash, metadata,
    source, module_id, external_reference_id, xp_earned
  )
  VALUES (
    v_passport_id, 'badge', v_module_title || ' Milestone', 'FGN Academy', now(),
    ARRAY[]::text[], v_hash,
    jsonb_build_object('module_id', v_module_id, 'lessons_completed', v_total),
    'module_milestone', v_module_id, v_ref, COALESCE(v_module_xp, 0)
  )
  ON CONFLICT DO NOTHING;

  RETURN NEW;
END;
$function$;

CREATE OR REPLACE FUNCTION public.backfill_credentials_for_course(p_course_id uuid)
RETURNS TABLE(minted_count integer, skipped_count integer, completions_scanned integer)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public', 'extensions'
AS $function$
DECLARE
  v_minted int := 0;
  v_skipped int := 0;
  v_scanned int := 0;
  v_course RECORD;
  r RECORD;
  v_passport_id uuid;
  v_completion_ref text;
  v_hash text;
BEGIN
  SELECT id, title, is_published INTO v_course FROM public.courses WHERE id = p_course_id;
  IF v_course IS NULL THEN
    RAISE EXCEPTION 'course % not found', p_course_id;
  END IF;
  IF NOT v_course.is_published THEN
    RAISE EXCEPTION 'course % is not published; publish before backfilling', p_course_id;
  END IF;

  FOR r IN
    SELECT DISTINCT
      uwc.id AS completion_id,
      uwc.user_id,
      uwc.work_order_id,
      uwc.score,
      uwc.completed_at,
      wo.fgn_origin_challenge_id AS challenge_id,
      wo.title AS wo_title,
      wo.game_title
    FROM public.user_work_order_completions uwc
    JOIN public.work_orders wo ON wo.id = uwc.work_order_id
    JOIN public.challenge_lesson_mappings clm
      ON clm.play_challenge_id = wo.fgn_origin_challenge_id
     AND clm.is_active = true
    JOIN public.lessons l ON l.id = clm.lesson_id
    JOIN public.modules m ON m.id = l.module_id
    WHERE m.course_id = p_course_id
      AND uwc.status = 'completed'
      AND COALESCE(uwc.score, 0) >= 70
  LOOP
    v_scanned := v_scanned + 1;
    v_passport_id := public.ensure_skill_passport(r.user_id);
    v_completion_ref := 'completion:' || r.completion_id::text;

    IF EXISTS (
      SELECT 1 FROM public.skill_credentials
      WHERE passport_id = v_passport_id
        AND (external_reference_id = v_completion_ref
             OR external_reference_id = r.challenge_id::text)
    ) THEN
      v_skipped := v_skipped + 1;
      CONTINUE;
    END IF;

    v_hash := encode(
      extensions.digest(
        (v_passport_id::text || r.wo_title || r.completion_id::text || now()::text)::bytea,
        'sha256'),
      'hex');

    INSERT INTO public.skill_credentials (
      passport_id, credential_type, title, issuer, issuer_app_slug,
      issued_at, game_title, score, skills_verified, verification_hash,
      external_reference_id, source, metadata
    ) VALUES (
      v_passport_id, 'skill_verification',
      'Challenge Completed: ' || r.wo_title,
      'FGN Academy', 'fgn-academy-backfill',
      r.completed_at, r.game_title, r.score,
      ARRAY[]::text[], v_hash,
      v_completion_ref, 'course_publish_backfill',
      jsonb_build_object(
        'challenge_id', r.challenge_id,
        'completion_id', r.completion_id,
        'course_id', p_course_id,
        'backfilled_at', now()
      )
    )
    ON CONFLICT DO NOTHING;

    IF FOUND THEN
      v_minted := v_minted + 1;
    ELSE
      v_skipped := v_skipped + 1;
    END IF;
  END LOOP;

  RETURN QUERY SELECT v_minted, v_skipped, v_scanned;
END;
$function$;