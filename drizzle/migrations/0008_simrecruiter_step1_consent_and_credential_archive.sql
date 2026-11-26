CREATE TABLE public.credential_id_archives (
  removed_credential_id uuid PRIMARY KEY,
  canonical_credential_id uuid,
  passport_id uuid NOT NULL,
  external_reference_id text,
  title text NOT NULL,
  reason text NOT NULL,
  original_created_at timestamptz NOT NULL,
  archived_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT ON public.credential_id_archives TO authenticated;
GRANT ALL ON public.credential_id_archives TO service_role;

ALTER TABLE public.credential_id_archives ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Platform admins can read credential ID archives"
ON public.credential_id_archives
FOR SELECT
TO authenticated
USING (public.has_role(auth.uid(), 'super_admin'::public.app_role));

CREATE INDEX credential_id_archives_canonical_id_idx
ON public.credential_id_archives (canonical_credential_id)
WHERE canonical_credential_id IS NOT NULL;

ALTER TABLE public.skill_passport
ADD COLUMN allow_recruiter_messages boolean NOT NULL DEFAULT false;

CREATE OR REPLACE FUNCTION public.enforce_passport_recruiter_message_consent()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  IF NOT NEW.is_public THEN
    NEW.allow_recruiter_messages := false;
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER trg_enforce_passport_recruiter_message_consent
BEFORE INSERT OR UPDATE OF is_public, allow_recruiter_messages ON public.skill_passport
FOR EACH ROW
EXECUTE FUNCTION public.enforce_passport_recruiter_message_consent();