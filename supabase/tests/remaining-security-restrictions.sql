-- Run through a privileged test connection with psql -v qa_user=<temporary learner uuid>.
-- The limited sandbox connection cannot update invitation records; use the
-- applied verification migration for the equivalent production assertions.
-- All fixture changes roll back.
BEGIN;
CREATE TEMP TABLE invitation_auth_fixture (
  id uuid, email text, email_confirmed_at timestamptz, invited_at timestamptz,
  raw_user_meta_data jsonb
);
CREATE TRIGGER invitation_fixture_insert AFTER INSERT ON invitation_auth_fixture
FOR EACH ROW EXECUTE FUNCTION public.handle_invitation_on_signup();
CREATE TRIGGER invitation_fixture_confirm AFTER UPDATE OF email_confirmed_at ON invitation_auth_fixture
FOR EACH ROW EXECUTE FUNCTION public.handle_invitation_on_signup();
SELECT set_config('test.qa_user', :'qa_user', true);
INSERT INTO public.user_invitations(email, role, invited_by)
VALUES ('remaining-security-fixture@example.com','moderator', :'qa_user');
INSERT INTO invitation_auth_fixture VALUES (:'qa_user','remaining-security-fixture@example.com',now(),NULL,'{"pending_role":"moderator","invitation_id":"spoof"}');
DO $$ BEGIN
  IF EXISTS(SELECT 1 FROM public.user_roles WHERE user_id=current_setting('test.qa_user')::uuid AND role='moderator') THEN
    RAISE EXCEPTION 'Auto-confirmed signup claimed invitation';
  END IF;
END $$;
DELETE FROM invitation_auth_fixture;
INSERT INTO invitation_auth_fixture VALUES (:'qa_user','remaining-security-fixture@example.com',NULL,NULL,'{}');
UPDATE invitation_auth_fixture SET email_confirmed_at=now();
DO $$ BEGIN
  IF EXISTS(SELECT 1 FROM public.user_roles WHERE user_id=current_setting('test.qa_user')::uuid AND role='moderator') THEN
    RAISE EXCEPTION 'Non-invited account claimed invitation';
  END IF;
END $$;
DELETE FROM invitation_auth_fixture;
INSERT INTO invitation_auth_fixture VALUES (:'qa_user','remaining-security-fixture@example.com',NULL,now(),'{}');
DO $$ BEGIN
  IF EXISTS(SELECT 1 FROM public.user_roles WHERE user_id=current_setting('test.qa_user')::uuid AND role='moderator') THEN
    RAISE EXCEPTION 'Unverified invitation granted role';
  END IF;
END $$;
UPDATE invitation_auth_fixture SET email_confirmed_at=now();
DO $$ BEGIN
  IF NOT EXISTS(SELECT 1 FROM public.user_roles WHERE user_id=current_setting('test.qa_user')::uuid AND role='moderator') OR
     NOT EXISTS(SELECT 1 FROM public.user_invitations WHERE email='remaining-security-fixture@example.com' AND status='accepted' AND accepted_at IS NOT NULL) THEN
    RAISE EXCEPTION 'Verified invitation did not grant role';
  END IF;
END $$;
DELETE FROM public.user_roles WHERE user_id=:'qa_user' AND role='moderator';
UPDATE invitation_auth_fixture SET email_confirmed_at=now()+interval '1 second';
DO $$ BEGIN
  IF EXISTS(SELECT 1 FROM public.user_roles WHERE user_id=current_setting('test.qa_user')::uuid AND role='moderator') THEN
    RAISE EXCEPTION 'Consumed invitation granted role again';
  END IF;
END $$;

INSERT INTO public.webhook_subscriptions(app_slug,webhook_url,secret,events,is_active)
SELECT app_slug,'https://studio.fgn.gg/security-fixture',repeat('a',64),ARRAY['credential.issued'],false
FROM public.authorized_apps ORDER BY created_at LIMIT 1;
DO $$ BEGIN
  BEGIN
    UPDATE public.webhook_subscriptions SET is_active=true WHERE webhook_url='https://studio.fgn.gg/security-fixture';
    RAISE EXCEPTION 'Unapproved destination activated';
  EXCEPTION WHEN insufficient_privilege THEN NULL; END;
END $$;
SELECT set_config('request.jwt.claim.sub', :'qa_user', true);
SELECT set_config('request.jwt.claims',json_build_object('sub', :'qa_user','role','authenticated')::text,true);
DO $$ BEGIN
  BEGIN
    PERFORM public.approve_webhook_destination(id) FROM public.webhook_subscriptions WHERE webhook_url='https://studio.fgn.gg/security-fixture';
    RAISE EXCEPTION 'Learner approved destination';
  EXCEPTION WHEN insufficient_privilege THEN NULL; END;
END $$;
-- Grant solely within this transaction; it is rolled back along with fixtures.
SELECT set_config('request.jwt.claims','{"role":"service_role"}',true);
INSERT INTO public.user_roles(user_id,role) VALUES (:'qa_user','super_admin');
SELECT set_config('request.jwt.claims',json_build_object('sub', :'qa_user','role','authenticated')::text,true);
SELECT public.approve_webhook_destination(id) FROM public.webhook_subscriptions WHERE webhook_url='https://studio.fgn.gg/security-fixture';
DO $$ BEGIN
  IF NOT EXISTS(SELECT 1 FROM public.webhook_subscriptions WHERE webhook_url='https://studio.fgn.gg/security-fixture'
    AND is_active AND approved_url=webhook_url AND approved_by=current_setting('test.qa_user')::uuid AND approved_at IS NOT NULL) THEN
    RAISE EXCEPTION 'Administrator approval did not activate exact destination';
  END IF;
END $$;
UPDATE public.webhook_subscriptions SET webhook_url='https://studio.fgn.gg/changed' WHERE webhook_url='https://studio.fgn.gg/security-fixture';
DO $$ BEGIN
  IF EXISTS(SELECT 1 FROM public.webhook_subscriptions WHERE webhook_url='https://studio.fgn.gg/changed'
    AND (is_active OR approved_url IS NOT NULL OR approved_by IS NOT NULL OR approved_at IS NOT NULL)) THEN
    RAISE EXCEPTION 'Changed destination retained approval';
  END IF;
END $$;
SELECT 'Invitation ownership and destination approval tests passed' AS result;
ROLLBACK;