-- Pairs with guild-hall-maker PR #14 (Play skill taxonomy: new heo: and site: groups).
-- DO NOT APPLY without Darcy's OK.
--
-- Play sends namespaced tags (heo:earthmoving, site:trench-excavation, ...) in
-- skills_verified. Academy's Play ingestion filter only accepts
-- (fiber|osha|cdl|gaming|difficulty), so every heo:/site: tag would be dropped and
-- recorded in metadata._dropped_tags. This migration:
--   1) lets the Play learning source accept heo: and site: tags,
--   2) adds the 16 heo:/site: tags to the canonical skill catalog (canonical_skills),
--      as classification 'needs_review', so Academy ops decide whether each is a new
--      canonical skill or an alias of an existing one,
--   3) adds a global skill_aliases row per tag so the namespaced Play tag resolves.
-- Insert-if-missing only: no existing rows are changed or deleted.

-- 1) Play source tag filter -----------------------------------------------------
-- Only widens the known v1 pattern; any custom pattern is left alone.
UPDATE public.learning_sources
   SET skill_tag_pattern = '^(fiber|osha|cdl|gaming|heo|site|difficulty):[a-z0-9-]+$'
 WHERE slug = 'play'
   AND skill_tag_pattern = '^(fiber|osha|cdl|gaming|difficulty):[a-z0-9-]+$';

ALTER TABLE public.learning_sources
  ALTER COLUMN skill_tag_pattern SET DEFAULT '^(fiber|osha|cdl|gaming|heo|site|difficulty):[a-z0-9-]+$';

-- 2) Canonical skills -----------------------------------------------------------
INSERT INTO public.canonical_skills (skill_key, skill_name, domain, classification, status, provenance, review_note)
SELECT v.tag, v.label, v.domain, 'needs_review'::public.skill_classification, 'active',
       jsonb_build_object('authored', 'play_skill_taxonomy_pr14', 'play_tag', v.tag, 'pairs_with', 'FGN2025/guild-hall-maker#14'),
       v.review_note
FROM (VALUES
  -- heo: Heavy Equipment Operation
  ('heo:earthmoving',             'Earthmoving',              'civil_earthworks', 'Near-duplicate of existing earthmoving_equipment_operation; consider aliasing instead.'),
  ('heo:equipment-familiarity',   'Equipment Familiarity',    'civil_earthworks', NULL),
  ('heo:contract-completion',     'Contract Completion',      'civil_earthworks', NULL),
  ('heo:safe-driving',            'Safe Driving',             'civil_earthworks', 'Overlaps existing defensive_driving (transport_logistics).'),
  ('heo:road-construction',       'Road Construction',        'civil_earthworks', NULL),
  ('heo:mobile-crane-operation',  'Mobile Crane Operation',   'civil_earthworks', NULL),
  ('heo:concrete-placement',      'Concrete Placement',       'civil_earthworks', NULL),
  ('heo:pre-operation-inspection','Pre-Operation Inspection', 'civil_earthworks', 'Same idea as existing pre_trip_inspection (transport_logistics), different equipment.'),
  ('heo:excavator-operation',     'Excavator Operation',      'civil_earthworks', 'Subset of existing earthmoving_equipment_operation.'),
  ('heo:wheel-loader-operation',  'Wheel Loader Operation',   'civil_earthworks', 'Subset of existing earthmoving_equipment_operation.'),
  ('heo:dozer-grade-control',     'Dozer Grade Control',      'civil_earthworks', 'Near-duplicate of existing grade_depth_control.'),
  ('heo:rigging-fundamentals',    'Rigging Fundamentals',     'civil_earthworks', NULL),
  -- site: Construction Site Work
  ('site:multi-phase-building',   'Multi-Phase Building',     'civil_earthworks', NULL),
  ('site:trench-excavation',      'Trench Excavation',        'civil_earthworks', 'Overlaps existing excavation_planning and excavation_trench_safety.'),
  ('site:demolition-debris',      'Demolition & Debris',      'civil_earthworks', 'Overlaps existing spoil_management.'),
  ('site:construction-sequencing','Construction Sequencing',  'civil_earthworks', NULL)
) AS v(tag, label, domain, review_note)
WHERE NOT EXISTS (SELECT 1 FROM public.canonical_skills c WHERE c.skill_key = v.tag);

-- 3) Global aliases: Play tag -> its canonical skill -------------------------------
INSERT INTO public.skill_aliases (alias_key, game_title, canonical_skill_id, source, note)
SELECT c.skill_key, NULL, c.id, 'play_skill_taxonomy', 'Play namespaced tag (guild-hall-maker PR #14)'
FROM public.canonical_skills c
WHERE c.skill_key IN (
  'heo:earthmoving','heo:equipment-familiarity','heo:contract-completion','heo:safe-driving',
  'heo:road-construction','heo:mobile-crane-operation','heo:concrete-placement','heo:pre-operation-inspection',
  'heo:excavator-operation','heo:wheel-loader-operation','heo:dozer-grade-control','heo:rigging-fundamentals',
  'site:multi-phase-building','site:trench-excavation','site:demolition-debris','site:construction-sequencing'
)
AND NOT EXISTS (
  SELECT 1 FROM public.skill_aliases a WHERE a.alias_key = c.skill_key AND a.game_title IS NULL
);
