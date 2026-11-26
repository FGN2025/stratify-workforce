CREATE UNIQUE INDEX skill_credentials_passport_external_result_unique
ON public.skill_credentials (passport_id, external_reference_id)
WHERE external_reference_id IS NOT NULL;

COMMENT ON INDEX public.skill_credentials_passport_external_result_unique IS 'One credential per Passport and external result reference, including legacy rows with a NULL credential_type_key.';