-- 1. public.canonical_skills: signed-in users see only active skills; platform admins see all.
DROP POLICY IF EXISTS "canonical_skills_read" ON public.canonical_skills;
CREATE POLICY "Signed-in read active canonical skills"
  ON public.canonical_skills
  FOR SELECT
  TO authenticated
  USING (
    status = 'active'
    OR public.has_role(auth.uid(), 'admin'::app_role)
    OR public.has_role(auth.uid(), 'super_admin'::app_role)
  );

-- 2. public.skill_aliases: signed-in users see only aliases mapped to active canonical skills; platform admins see all.
DROP POLICY IF EXISTS "skill_aliases_read" ON public.skill_aliases;
CREATE POLICY "Signed-in read active skill aliases"
  ON public.skill_aliases
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1
      FROM public.canonical_skills cs
      WHERE cs.id = skill_aliases.canonical_skill_id
        AND cs.status = 'active'
    )
    OR public.has_role(auth.uid(), 'admin'::app_role)
    OR public.has_role(auth.uid(), 'super_admin'::app_role)
  );

-- 3. public.catalog_versions: internal Studio catalog version tracker, platform admins only.
DROP POLICY IF EXISTS "catalog_versions readable by authenticated" ON public.catalog_versions;
CREATE POLICY "Platform admins read catalog versions"
  ON public.catalog_versions
  FOR SELECT
  TO authenticated
  USING (
    public.has_role(auth.uid(), 'admin'::app_role)
    OR public.has_role(auth.uid(), 'super_admin'::app_role)
  );

-- 4. public.signal_strength_schemes: internal evidence strength scoring schemes, platform admins only.
DROP POLICY IF EXISTS "schemes_read" ON public.signal_strength_schemes;
CREATE POLICY "Platform admins read signal strength schemes"
  ON public.signal_strength_schemes
  FOR SELECT
  TO authenticated
  USING (
    public.has_role(auth.uid(), 'admin'::app_role)
    OR public.has_role(auth.uid(), 'super_admin'::app_role)
  );

-- 5. public.program_games: match visibility of parent program; platform admins see all.
DROP POLICY IF EXISTS "Program games readable" ON public.program_games;
CREATE POLICY "Signed-in read visible program games"
  ON public.program_games
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1
      FROM public.programs p
      WHERE p.id = program_games.program_id
        AND p.availability = ANY (ARRAY['live'::text, 'preview'::text, 'coming_soon'::text])
    )
    OR public.has_role(auth.uid(), 'admin'::app_role)
    OR public.has_role(auth.uid(), 'super_admin'::app_role)
  );

-- 6. public.program_pathways: match visibility of parent program and linked course/work order; platform admins see all.
DROP POLICY IF EXISTS "Program pathways readable" ON public.program_pathways;
CREATE POLICY "Signed-in read visible program pathways"
  ON public.program_pathways
  FOR SELECT
  TO authenticated
  USING (
    (
      EXISTS (
        SELECT 1
        FROM public.programs p
        WHERE p.id = program_pathways.program_id
          AND p.availability = ANY (ARRAY['live'::text, 'preview'::text, 'coming_soon'::text])
      )
      AND (course_id IS NULL OR public.is_course_visible(auth.uid(), course_id))
      AND (work_order_id IS NULL OR public.is_work_order_visible(auth.uid(), work_order_id))
    )
    OR public.has_role(auth.uid(), 'admin'::app_role)
    OR public.has_role(auth.uid(), 'super_admin'::app_role)
  );

-- 7. public.program_requirements: signed-in users see only current requirements for visible programs; platform admins see all.
DROP POLICY IF EXISTS "Signed-in read requirements" ON public.program_requirements;
CREATE POLICY "Signed-in read current visible program requirements"
  ON public.program_requirements
  FOR SELECT
  TO authenticated
  USING (
    (
      is_current = true
      AND EXISTS (
        SELECT 1
        FROM public.programs p
        WHERE p.id = program_requirements.program_id
          AND p.availability = ANY (ARRAY['live'::text, 'preview'::text, 'coming_soon'::text])
      )
    )
    OR public.has_role(auth.uid(), 'admin'::app_role)
    OR public.has_role(auth.uid(), 'super_admin'::app_role)
  );