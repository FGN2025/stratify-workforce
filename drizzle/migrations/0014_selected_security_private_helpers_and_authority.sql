CREATE OR REPLACE FUNCTION public.security_trusted_database_call()
RETURNS boolean LANGUAGE sql STABLE SET search_path=public AS $$
 SELECT auth.role() = 'service_role' OR
 (auth.uid() IS NULL AND COALESCE(auth.role(),'') = '' AND
  current_setting('role',true) IN ('none','postgres','supabase_auth_admin'));
$$;
REVOKE ALL ON FUNCTION public.security_trusted_database_call() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.security_trusted_database_call() TO authenticated, service_role;
DO $$
DECLARE item record; definition text;
BEGIN
 FOR item IN SELECT p.oid, p.proname FROM pg_proc p JOIN pg_namespace n ON n.oid=p.pronamespace
 WHERE n.nspname='public' AND p.proname IN ('get_parent_tenants','get_child_tenants') LOOP
  definition := replace(pg_get_functiondef(item.oid), 'FUNCTION public.' || item.proname || '(', 'FUNCTION public.security_internal_' || item.proname || '(');
  EXECUTE definition;
  EXECUTE 'REVOKE ALL ON FUNCTION public.security_internal_' || item.proname || '(uuid) FROM PUBLIC, anon, authenticated';
  EXECUTE 'GRANT EXECUTE ON FUNCTION public.security_internal_' || item.proname || '(uuid) TO service_role';
 END LOOP;
END $$;
CREATE OR REPLACE FUNCTION public.security_can_access_subject(p_subject uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$
 SELECT public.security_trusted_database_call() OR
 (auth.uid() IS NOT NULL AND (
  auth.uid()=p_subject OR public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'super_admin') OR
  EXISTS (
   SELECT 1 FROM public.community_memberships manager
   WHERE manager.user_id=auth.uid() AND manager.request_status='approved' AND manager.role IN ('admin','owner')
   AND EXISTS (
    SELECT 1 FROM public.profiles target WHERE target.id=p_subject AND
    (target.tenant_id=manager.tenant_id OR target.tenant_id IN (SELECT public.security_internal_get_child_tenants(manager.tenant_id)))
    UNION ALL
    SELECT 1 FROM public.community_memberships target WHERE target.user_id=p_subject AND target.request_status='approved' AND
    (target.tenant_id=manager.tenant_id OR target.tenant_id IN (SELECT public.security_internal_get_child_tenants(manager.tenant_id)))
   )
  )
 ));
$$;
CREATE OR REPLACE FUNCTION public.security_can_access_tenant(p_tenant uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$
 SELECT public.security_trusted_database_call() OR
 (auth.uid() IS NOT NULL AND (
 public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'super_admin') OR
 EXISTS (SELECT 1 FROM public.community_memberships cm
  WHERE cm.user_id=auth.uid() AND cm.request_status='approved' AND
  (cm.tenant_id=p_tenant OR cm.tenant_id IN (SELECT public.security_internal_get_parent_tenants(p_tenant))))
 ));
$$;
REVOKE ALL ON FUNCTION public.security_can_access_subject(uuid), public.security_can_access_tenant(uuid) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.security_can_access_subject(uuid), public.security_can_access_tenant(uuid) TO authenticated,service_role;
DO $$
DECLARE spec record; fn record; header text; original text; args text; guard text; body text; internal_name text;
BEGIN
 FOR spec IN SELECT * FROM (VALUES
 ('get_parent_tenants','p_tenant_id','tenant','uuid'),
 ('get_child_tenants','p_tenant_id','tenant','uuid'),
 ('get_accessible_tenants','p_user_id','subject','uuid'),
 ('evidence_tenant_for_user','p_user','subject','uuid'),
 ('current_or_user_tenant','p_user','subject','uuid'),
 ('current_tenant_id','p_user','subject','uuid'),
 ('ensure_skill_passport','p_user_id','subject','uuid'),
 ('generate_app_api_key','p_app_id','app','uuid'),
 ('calculate_readiness','p_user_id,p_career_path_id','subject','uuid,text'),
 ('get_leaderboard_data','','leaderboard',''),
 ('get_leaderboard_data','_game_title','leaderboard','text'),
 ('get_event_participants','p_event_id','event','uuid')
 ) AS s(name,arguments,kind,types) LOOP
  SELECT p.oid,p.proname INTO fn FROM pg_proc p JOIN pg_namespace n ON n.oid=p.pronamespace
  WHERE n.nspname='public' AND p.proname=spec.name AND oidvectortypes(p.proargtypes)=replace(spec.types,',',', ');
  IF NOT FOUND THEN RAISE EXCEPTION 'missing selected helper % (%)',spec.name,spec.types; END IF;
  original := pg_get_functiondef(fn.oid);
  internal_name := 'security_internal_' || spec.name;
  EXECUTE replace(original,'FUNCTION public.' || spec.name || '(','FUNCTION public.' || internal_name || '(');
  EXECUTE 'REVOKE ALL ON FUNCTION public.' || internal_name || '(' || spec.types || ') FROM PUBLIC, anon, authenticated';
  EXECUTE 'GRANT EXECUTE ON FUNCTION public.' || internal_name || '(' || spec.types || ') TO service_role';
  header := split_part(original,'AS $function$',1);
  header := replace(header,'LANGUAGE sql','LANGUAGE plpgsql');
  args := spec.arguments;
  IF spec.kind='subject' THEN
   guard := 'public.security_can_access_subject(' || split_part(args,',',1) || ')';
  ELSIF spec.kind='tenant' THEN
   guard := 'public.security_can_access_tenant(' || args || ')';
  ELSIF spec.kind='app' THEN
   guard := 'public.security_trusted_database_call() OR public.has_role(auth.uid(),''super_admin'') OR EXISTS (SELECT 1 FROM public.authorized_apps a WHERE a.id=p_app_id AND a.owner_id=auth.uid() AND public.has_role(auth.uid(),''developer''))';
  ELSIF spec.kind='event' THEN
   guard := 'public.security_trusted_database_call() OR (auth.uid() IS NOT NULL AND EXISTS (SELECT 1 FROM public.events e WHERE e.id=p_event_id AND (e.created_by=auth.uid() OR public.has_role(auth.uid(),''admin'') OR public.has_role(auth.uid(),''super_admin'') OR EXISTS (SELECT 1 FROM public.event_registrations r WHERE r.event_id=e.id AND r.user_id=auth.uid() AND r.status IN (''registered'',''confirmed'')) OR public.is_tenant_admin(auth.uid(),COALESCE(e.tenant_id,e.owner_tenant_id)))))';
  ELSE guard := 'public.security_trusted_database_call() OR auth.uid() IS NOT NULL';
  END IF;
  body := 'BEGIN IF NOT COALESCE((' || guard || '),false) THEN RAISE EXCEPTION ''forbidden'' USING ERRCODE=''42501''; END IF; ';
  IF spec.kind='leaderboard' THEN
   body := body || 'RETURN QUERY SELECT * FROM public.' || internal_name || '(' || args || ') r WHERE public.security_can_access_subject(r.user_id);';
  ELSIF position('RETURNS TABLE' in original)>0 OR position('RETURNS SETOF' in original)>0 THEN
   body := body || 'RETURN QUERY SELECT * FROM public.' || internal_name || '(' || args || ');';
  ELSE body := body || 'RETURN public.' || internal_name || '(' || args || ');';
  END IF;
  EXECUTE header || 'AS $function$ ' || body || ' END; $function$';
  EXECUTE 'REVOKE ALL ON FUNCTION public.' || spec.name || '(' || spec.types || ') FROM PUBLIC, anon';
  EXECUTE 'GRANT EXECUTE ON FUNCTION public.' || spec.name || '(' || spec.types || ') TO authenticated, service_role';
 END LOOP;
END $$;
CREATE OR REPLACE FUNCTION public.handle_admin_user()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
BEGIN RETURN NEW; END;
$$;
DROP POLICY IF EXISTS "Users can add credentials to their passport" ON public.skill_credentials;
REVOKE INSERT, UPDATE, DELETE ON public.skill_credentials FROM authenticated,anon;
GRANT INSERT,UPDATE,DELETE ON public.skill_credentials TO service_role;
DROP POLICY IF EXISTS "Admins can insert roles" ON public.user_roles;
CREATE POLICY "Admins can insert roles" ON public.user_roles FOR INSERT TO authenticated
 WITH CHECK (public.has_role(auth.uid(),'super_admin') OR
 (public.has_role(auth.uid(),'admin') AND role IN ('user','moderator','developer')));
DROP POLICY IF EXISTS "Admins can delete roles" ON public.user_roles;
CREATE POLICY "Admins can delete roles" ON public.user_roles FOR DELETE TO authenticated
 USING (public.has_role(auth.uid(),'super_admin') OR
 (public.has_role(auth.uid(),'admin') AND role IN ('user','moderator','developer')));
CREATE OR REPLACE FUNCTION public.guard_authorized_app_authority()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
BEGIN
 IF public.security_trusted_database_call() OR public.has_role(auth.uid(),'super_admin') THEN RETURN NEW; END IF;
 IF TG_OP='INSERT' THEN
  IF NEW.can_issue_credentials OR cardinality(NEW.credential_types_allowed)>0 OR NEW.can_submit_packages OR NEW.can_submit_courses OR NEW.can_read_catalog OR NEW.tenant_id IS NOT NULL OR NEW.catalog_tenant_id IS NOT NULL THEN
   RAISE EXCEPTION 'App authority requires platform-owner approval' USING ERRCODE='42501';
  END IF;
 ELSE
  IF (NEW.can_issue_credentials,NEW.credential_types_allowed,NEW.can_submit_packages,NEW.can_submit_courses,NEW.can_read_catalog,NEW.tenant_id,NEW.catalog_tenant_id,NEW.catalog_include_descendants,NEW.owner_id,NEW.app_slug)
  IS DISTINCT FROM (OLD.can_issue_credentials,OLD.credential_types_allowed,OLD.can_submit_packages,OLD.can_submit_courses,OLD.can_read_catalog,OLD.tenant_id,OLD.catalog_tenant_id,OLD.catalog_include_descendants,OLD.owner_id,OLD.app_slug) THEN
   RAISE EXCEPTION 'App authority requires platform-owner approval' USING ERRCODE='42501';
  END IF;
 END IF;
 RETURN NEW;
END;
$$;
CREATE TRIGGER guard_authorized_app_authority BEFORE INSERT OR UPDATE ON public.authorized_apps
FOR EACH ROW EXECUTE FUNCTION public.guard_authorized_app_authority();
UPDATE public.internal_dispatch_targets SET headers = headers || jsonb_build_object(
 'x-internal-dispatch-key',encode(extensions.gen_random_bytes(32),'hex'))
WHERE name='process-play-replay-queue' AND NOT (headers ? 'x-internal-dispatch-key');