-- 1. public.tenant_program_offerings: restrict SELECT to members/admins of the tenant or platform admins,
-- and fix swapped argument order in the admin management policy.
DROP POLICY IF EXISTS "Offerings readable by signed-in users" ON public.tenant_program_offerings;
CREATE POLICY "Tenant members and admins read offerings"
  ON public.tenant_program_offerings
  FOR SELECT
  TO authenticated
  USING (
    tenant_id IN (SELECT public.get_accessible_tenants(auth.uid()))
    OR public.is_tenant_admin(auth.uid(), tenant_id)
    OR public.has_role(auth.uid(), 'admin'::app_role)
    OR public.has_role(auth.uid(), 'super_admin'::app_role)
  );

DROP POLICY IF EXISTS "Tenant or platform admins manage offerings" ON public.tenant_program_offerings;
CREATE POLICY "Tenant or platform admins manage offerings"
  ON public.tenant_program_offerings
  FOR ALL
  TO authenticated
  USING (
    public.is_tenant_admin(auth.uid(), tenant_id)
    OR public.has_role(auth.uid(), 'admin'::app_role)
    OR public.has_role(auth.uid(), 'super_admin'::app_role)
  )
  WITH CHECK (
    public.is_tenant_admin(auth.uid(), tenant_id)
    OR public.has_role(auth.uid(), 'admin'::app_role)
    OR public.has_role(auth.uid(), 'super_admin'::app_role)
  );

-- 2. public.simulation_activity_cache: internal FGN.GG reconciliation cache, platform admins only.
DROP POLICY IF EXISTS "Signed-in users can read the activity cache" ON public.simulation_activity_cache;
CREATE POLICY "Platform admins can read the activity cache"
  ON public.simulation_activity_cache
  FOR SELECT
  TO authenticated
  USING (
    public.has_role(auth.uid(), 'admin'::app_role)
    OR public.has_role(auth.uid(), 'super_admin'::app_role)
  );

-- 3. public.application_disciplines: match visibility of applications and disciplines (hide links to hidden entries).
DROP POLICY IF EXISTS "Signed-in read application disciplines" ON public.application_disciplines;
CREATE POLICY "Signed-in read visible application disciplines"
  ON public.application_disciplines
  FOR SELECT
  TO authenticated
  USING (
    (
      EXISTS (
        SELECT 1
        FROM public.applications a
        WHERE a.id = application_disciplines.application_id
          AND a.status <> 'hidden'
      )
      AND EXISTS (
        SELECT 1
        FROM public.disciplines d
        WHERE d.id = application_disciplines.discipline_id
          AND d.status <> 'hidden'
      )
    )
    OR public.has_role(auth.uid(), 'admin'::app_role)
    OR public.has_role(auth.uid(), 'super_admin'::app_role)
  );

-- 4. public.program_applications: match visibility of programs and applications (hide links to non-visible entries).
DROP POLICY IF EXISTS "Signed-in read program applications" ON public.program_applications;
CREATE POLICY "Signed-in read visible program applications"
  ON public.program_applications
  FOR SELECT
  TO authenticated
  USING (
    (
      EXISTS (
        SELECT 1
        FROM public.programs p
        WHERE p.id = program_applications.program_id
          AND p.availability = ANY (ARRAY['live'::text, 'preview'::text, 'coming_soon'::text])
      )
      AND EXISTS (
        SELECT 1
        FROM public.applications a
        WHERE a.id = program_applications.application_id
          AND a.status <> 'hidden'
      )
    )
    OR public.has_role(auth.uid(), 'admin'::app_role)
    OR public.has_role(auth.uid(), 'super_admin'::app_role)
  );