DO $$
DECLARE r record; d text;
BEGIN
  FOR r IN SELECT p.oid, p.proname FROM pg_proc p
           WHERE p.pronamespace = 'public'::regnamespace
             AND p.proname IN ('is_work_order_visible','is_course_visible','is_event_visible') LOOP
    d := pg_get_functiondef(r.oid);
    IF position('v_active := public.current_tenant_id(p_user);' in d) = 0 THEN
      RAISE EXCEPTION 'unexpected body for %', r.proname;
    END IF;
    d := replace(d, 'v_active := public.current_tenant_id(p_user);',
      'v_active := CASE WHEN p_user IS NULL THEN NULL ELSE public.current_tenant_id(p_user) END;');
    EXECUTE d;
  END LOOP;
END $$;

DROP POLICY "tech_cert_requires_technical_skills_badge" ON public.courses;
CREATE POLICY "tech_cert_requires_technical_skills_badge" ON public.courses
AS RESTRICTIVE FOR SELECT TO public
USING (
  id <> 'c639fc10-4534-4779-b685-cffb20289f3f'::uuid
  OR EXISTS (
    SELECT 1 FROM public.skill_credentials sc
    JOIN public.skill_passport sp ON sc.passport_id = sp.id
    WHERE sp.user_id = auth.uid() AND sc.credential_type = 'badge'::public.credential_type AND sc.title = 'Technical Skills'
  )
  OR public.has_role(auth.uid(), 'admin'::public.app_role)
  OR public.has_role(auth.uid(), 'super_admin'::public.app_role)
);

DROP POLICY "tier2_modules_require_construction_foundation" ON public.modules;
CREATE POLICY "tier2_modules_require_construction_foundation" ON public.modules
FOR SELECT TO public
USING (
  EXISTS (SELECT 1 FROM public.courses c WHERE c.id = modules.course_id AND c.is_published = true)
  AND (
    NOT (course_id = 'dab09852-eeb2-431f-b2f4-b881c6b4aa7f'::uuid AND order_index >= 6)
    OR EXISTS (
      SELECT 1 FROM public.skill_credentials sc
      JOIN public.skill_passport sp ON sc.passport_id = sp.id
      WHERE sp.user_id = auth.uid() AND sc.credential_type = 'badge'::public.credential_type AND sc.title = 'Construction Foundation'
    )
  )
);

DROP POLICY "tier2_lessons_require_construction_foundation" ON public.lessons;
CREATE POLICY "tier2_lessons_require_construction_foundation" ON public.lessons
FOR SELECT TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM public.modules m JOIN public.courses c ON c.id = m.course_id
    WHERE m.id = lessons.module_id AND c.is_published = true
  )
  AND (
    NOT EXISTS (
      SELECT 1 FROM public.modules m
      WHERE m.id = lessons.module_id AND m.course_id = 'dab09852-eeb2-431f-b2f4-b881c6b4aa7f'::uuid AND m.order_index >= 6
    )
    OR EXISTS (
      SELECT 1 FROM public.skill_credentials sc
      JOIN public.skill_passport sp ON sc.passport_id = sp.id
      WHERE sp.user_id = auth.uid() AND sc.credential_type = 'badge'::public.credential_type AND sc.title = 'Construction Foundation'
    )
  )
);