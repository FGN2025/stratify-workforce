COMMENT ON FUNCTION public.handle_invitation_on_signup() IS 'Consumes a pending invitation only after Auth verifies the invited account; auto-confirmed signup does not establish mailbox ownership.';
DO $test$
DECLARE qa uuid := 'c9dc29f4-6aa8-49e3-a641-711c872ff35a'; app text; sub uuid;
BEGIN
  BEGIN
    CREATE TEMP TABLE invitation_verification_fixture(id uuid, email text, email_confirmed_at timestamptz, invited_at timestamptz, raw_user_meta_data jsonb);
    CREATE TRIGGER invitation_fixture_insert AFTER INSERT ON invitation_verification_fixture FOR EACH ROW EXECUTE FUNCTION public.handle_invitation_on_signup();
    CREATE TRIGGER invitation_fixture_update AFTER UPDATE OF email_confirmed_at ON invitation_verification_fixture FOR EACH ROW EXECUTE FUNCTION public.handle_invitation_on_signup();
    INSERT INTO public.user_invitations(email,role,invited_by) VALUES('security-verification-fixture@example.com','moderator',qa);
    INSERT INTO invitation_verification_fixture VALUES(qa,'security-verification-fixture@example.com',now(),NULL,'{"pending_role":"moderator"}');
    IF EXISTS(SELECT 1 FROM public.user_roles WHERE user_id=qa AND role='moderator') THEN RAISE EXCEPTION 'Auto-confirmed signup granted invitation'; END IF;
    DELETE FROM invitation_verification_fixture WHERE id=qa;
    INSERT INTO invitation_verification_fixture VALUES(qa,'security-verification-fixture@example.com',NULL,NULL,'{}');
    UPDATE invitation_verification_fixture SET email_confirmed_at=now() WHERE id=qa;
    IF EXISTS(SELECT 1 FROM public.user_roles WHERE user_id=qa AND role='moderator') THEN RAISE EXCEPTION 'Non-invited confirmation granted invitation'; END IF;
    DELETE FROM invitation_verification_fixture WHERE id=qa;
    INSERT INTO invitation_verification_fixture VALUES(qa,'security-verification-fixture@example.com',NULL,now(),'{}');
    IF EXISTS(SELECT 1 FROM public.user_roles WHERE user_id=qa AND role='moderator') THEN RAISE EXCEPTION 'Unverified invitation granted role'; END IF;
    UPDATE invitation_verification_fixture SET email_confirmed_at=now() WHERE id=qa;
    IF NOT EXISTS(SELECT 1 FROM public.user_roles WHERE user_id=qa AND role='moderator') OR NOT EXISTS(SELECT 1 FROM public.user_invitations WHERE email='security-verification-fixture@example.com' AND status='accepted') THEN RAISE EXCEPTION 'Verified invitation did not grant role'; END IF;
    DELETE FROM public.user_roles WHERE user_id=qa AND role='moderator';
    UPDATE invitation_verification_fixture SET email_confirmed_at=now()+interval '1 second' WHERE id=qa;
    IF EXISTS(SELECT 1 FROM public.user_roles WHERE user_id=qa AND role='moderator') THEN RAISE EXCEPTION 'Consumed invitation granted role twice'; END IF;
    SELECT app_slug INTO app FROM public.authorized_apps ORDER BY created_at LIMIT 1;
    INSERT INTO public.webhook_subscriptions(app_slug,webhook_url,secret,events,is_active) VALUES(app,'https://studio.fgn.gg/security-verification',repeat('a',64),ARRAY['credential.issued'],false) RETURNING id INTO sub;
    BEGIN
      UPDATE public.webhook_subscriptions SET is_active=true WHERE id=sub;
      RAISE EXCEPTION 'Unapproved destination activated';
    EXCEPTION WHEN insufficient_privilege THEN NULL; END;
    PERFORM set_config('request.jwt.claim.sub',qa::text,true);
    PERFORM set_config('request.jwt.claims',json_build_object('sub',qa,'role','authenticated')::text,true);
    BEGIN
      PERFORM public.approve_webhook_destination(sub);
      RAISE EXCEPTION 'Learner approved destination';
    EXCEPTION WHEN insufficient_privilege THEN NULL; END;
    PERFORM set_config('request.jwt.claims','{"role":"service_role"}',true);
    INSERT INTO public.user_roles(user_id,role) VALUES(qa,'super_admin');
    PERFORM set_config('request.jwt.claims',json_build_object('sub',qa,'role','authenticated')::text,true);
    PERFORM public.approve_webhook_destination(sub);
    IF NOT EXISTS(SELECT 1 FROM public.webhook_subscriptions WHERE id=sub AND is_active AND approved_url=webhook_url AND approved_by=qa AND approved_at IS NOT NULL) THEN RAISE EXCEPTION 'Administrator approval failed'; END IF;
    UPDATE public.webhook_subscriptions SET webhook_url='https://studio.fgn.gg/security-changed' WHERE id=sub;
    IF EXISTS(SELECT 1 FROM public.webhook_subscriptions WHERE id=sub AND (is_active OR approved_url IS NOT NULL OR approved_by IS NOT NULL OR approved_at IS NOT NULL)) THEN RAISE EXCEPTION 'Changed destination retained approval'; END IF;
    RAISE EXCEPTION 'rollback successful security fixtures' USING ERRCODE='ZX001';
  EXCEPTION WHEN SQLSTATE 'ZX001' THEN
    RAISE NOTICE 'All invitation and webhook approval assertions passed; fixtures rolled back';
  END;
END $test$;