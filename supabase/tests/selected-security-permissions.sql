-- Read-only regression checks. Each expression fails if a protected grant returns.
SELECT
  1 / CASE WHEN NOT has_table_privilege('authenticated','public.skill_credentials','INSERT') THEN 1 ELSE 0 END AS learner_cannot_insert_credentials,
  1 / CASE WHEN NOT has_function_privilege('anon','public.get_accessible_tenants(uuid)','EXECUTE') THEN 1 ELSE 0 END AS memberships_require_auth,
  1 / CASE WHEN NOT has_function_privilege('anon','public.current_or_user_tenant(uuid)','EXECUTE') THEN 1 ELSE 0 END AS organization_lookup_requires_auth,
  1 / CASE WHEN NOT has_function_privilege('anon','public.current_tenant_id(uuid)','EXECUTE') THEN 1 ELSE 0 END AS active_organization_requires_auth,
  1 / CASE WHEN NOT has_function_privilege('anon','public.evidence_tenant_for_user(uuid)','EXECUTE') THEN 1 ELSE 0 END AS evidence_organization_requires_auth,
  1 / CASE WHEN NOT has_function_privilege('anon','public.ensure_skill_passport(uuid)','EXECUTE') THEN 1 ELSE 0 END AS passport_creation_requires_auth,
  1 / CASE WHEN NOT has_function_privilege('anon','public.calculate_readiness(uuid,text)','EXECUTE') THEN 1 ELSE 0 END AS readiness_requires_auth,
  1 / CASE WHEN NOT has_function_privilege('anon','public.get_parent_tenants(uuid)','EXECUTE') THEN 1 ELSE 0 END AS ancestors_require_auth,
  1 / CASE WHEN NOT has_function_privilege('anon','public.get_child_tenants(uuid)','EXECUTE') THEN 1 ELSE 0 END AS descendants_require_auth,
  1 / CASE WHEN NOT has_function_privilege('anon','public.get_event_participants(uuid)','EXECUTE') THEN 1 ELSE 0 END AS attendance_requires_auth,
  1 / CASE WHEN NOT has_function_privilege('anon','public.generate_app_api_key(uuid)','EXECUTE') THEN 1 ELSE 0 END AS key_rotation_requires_auth,
  1 / CASE WHEN NOT has_function_privilege('anon','public.get_leaderboard_data(text)','EXECUTE') THEN 1 ELSE 0 END AS statistics_require_auth,
  1 / CASE WHEN NOT EXISTS (
    SELECT 1 FROM pg_proc p JOIN pg_namespace n ON n.oid=p.pronamespace
    WHERE n.nspname='public' AND p.proname LIKE 'security_internal_%'
      AND (has_function_privilege('anon',p.oid,'EXECUTE') OR has_function_privilege('authenticated',p.oid,'EXECUTE'))
  ) THEN 1 ELSE 0 END AS internal_helpers_cannot_bypass_guards;