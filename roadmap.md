# Roadmap — Phase 1B: Canonical Simulation Activity identity

## Public Academy branding (2026-09-30)

- [x] Present FGN Academy as the product brand on signed-out pages
- [x] Reduce signed-out navigation to Discover, Learn, and Communities
- [x] Keep organization identity and selection inside the signed-in account menu
- [x] Verify signed-out desktop/mobile presentation and signed-in organization context

## Public discovery and learner workspace (2026-09-30)

- [x] Give signed-out visitors a dedicated Course-focused public experience without the application sidebar
- [x] Add a signed-in workspace overview for Courses, Work Orders, XP, Skill Passport progress, and upcoming activity
- [x] Route sign-in and product-home actions to the correct public or workspace destination
- [x] Verify signed-out and signed-in experiences on desktop and mobile

## Work Order publication readiness (2026-09-30)

- [x] Block publication without a meaningful title, summary, image, and usable task briefs
- [x] Return the missing requirements from every admin activation path
- [x] Allow meaningful Work Order and task titles to wrap
- [x] Verify the signed-in workspace on desktop and mobile

- [x] Step 1 — Discover live FGN.GG contract (probe + `docs/api/integration-guides/gg-simulation-activity-contract.md`)
- [x] Step 2 — `work_orders.simulation_activity_id` (uuid, nullable, no FK) + disposable `simulation_activity_cache`
- [x] Step 3 — Carry canonical id through `import-challenge-as-workorder`; completion sync validates provenance only
- [x] Step 4 — Reconciliation staging table + proposal run (no writes to `work_orders` without approval)
- [x] Step 5 — Admin Activity Mapping Console
- [x] Step 6 — Five Golden Paths reconciliation report (`docs/golden-paths-reconciliation.md`)
- [x] Step 7 — Skills/evidence findings (`docs/golden-paths-skills-evidence-findings.md`)
- [x] Step 8 — Health check extensions + regression pass; checkpoint summary in `docs/phase-1b-checkpoint-summary.md`

## Checkpoint decisions (applied 2026-09-22)

- [x] Approve MSFS Preflight Aircraft Inspection mapping only (`eff75523-…` → `b12e6fe2-…`), identity column only
- [x] Hold both Excavation and Trenching Work Orders in review — duplicate educational record, nothing minted or retired
- [x] Preserve the Conduit Placement and Backfill duplication as a recorded pending-review item
- [x] Console: `ACCEPTED_MULTI_INTERPRETATION` resolved state, shared activity as observation, grouped view + accept action
- [x] Record the three GG-only Golden Paths as GG ONLY — ACADEMY WORK ORDER NOT YET AUTHORED (none created)
- [x] Phase 2 revised architecture written to `docs/phase-2-evidence-skills-architecture.md`

Broad catalog migration remains withheld. No Phase 2 tables have been created —
implementation of the Evidence + Skills model awaits an explicit build instruction.

# Phase 2D — Skills governance + staged migration (review gate reached)

- [x] Resolve the six needs_review canonical skills (aliases preserved, no generic Documentation skill)
- [x] Seven new canonical skills for civil earthworks / underground infrastructure
- [x] Maturity model: `work_order_migration_maturity` + `work_order_migration_readiness` (approval-only promotion)
- [x] Excavation and Trenching: one canonical activity, two valid interpretations (Construction + Fiber)
- [x] Controlled non-admin learner test per interpretation; 16 v2_fit_weighted signals, shared provenance
- [x] Structured-evidence artifact kind defect fixed
- [x] Admin migration maturity + industry rollout views in the Activity Mapping console
- [x] Security/RLS regression (learner, reviewer, cross-community admin, signed out)
- [x] A–M report in `docs/phase-2d-build-report.md`
- [ ] AWAITING APPROVAL — no further industry migration until the review gate is cleared

# Phase 3 prep — FGN Studio read-only catalog contract

- [x] Scope confirmed by owner: FGN Global `efd28c29-…`, descendants disabled, read-only
- [ ] Corrections: CORS/discovery exceptions, scope-filtered visibility metadata, scope-bound cursors with safe retries, authenticated proxy token delivery
- [ ] Handoff doc: exact API + OpenAPI URLs, deployment status, real test results, remaining Studio steps
- [ ] Short-lived tenant-scoped Studio tokens (expiry + revocation documented); durable app key stays operator-side
- [ ] `studio-catalog` read API: /capabilities, /skills, /work-order-relationships, /vocabulary, /sources
- [ ] All maturity levels incl. null/unclassified + Academy-native retrievable without an activityIds filter
- [ ] Visibility/curation reported separately from maturity (or declared unsupported)
- [ ] Explicit versions on every response; stale-read + concurrent-pagination semantics documented
- [ ] Vocabulary versioning/invalidation, fail-closed on unknown constraint formats
- [ ] Public OpenAPI doc, approved-origin CORS, contract-version mismatch response
- [ ] Pre-handoff verification suite; completed vs planned clearly distinguished
- [ ] Read-only; Studio approvals simulated; Phase 4 (writes) blocked

## Phase 3 prep — Studio catalog read API (2026-09-23)
- [x] Scope confirmed: FGN Global efd28c29-…, descendants off, read-only, all maturity levels incl. unclassified
- [x] Four corrections built: CORS/discovery exceptions, tenant-filtered curation metadata, scope-bound idempotent cursors, proxy-only short-lived tokens
- [x] Full pre-handoff verification suite executed against the deployed endpoint (27 checks)
- [x] Docs: docs/api/studio-catalog/README.md, docs/openapi/studio-catalog.yaml, docs/phase-3-studio-handoff.md
- [ ] Register Studio's browser origin(s) + issue operator key out-of-band (blocked: awaiting Studio's proxy/origin details)
- [ ] Admin UI for catalog-read scope + token revoke list (server-side administration only today)

## Programs, learning and organization navigation (2026-09-30)
- [x] Program registry tables (programs, program_games, program_pathways, tenant_program_offerings) with platform-admin writes and community-admin offerings
- [x] Public read-only `program-registry` feed (contract 2026-09-30.1)
- [x] Public /programs directory and /programs/:key pages; header link
- [x] Signed-in sidebar grouped: Explore programs / My learning / My organization
- [ ] Admin screen for editing registry entries (platform admin)
- [ ] Community-admin screen to turn programs on for their organization
- [ ] Link Courses/Work Orders to programs (program_pathways is empty)
- [ ] Assessment doc: registry vs each live site (capabilities marked "unverified" until checked)
- [ ] railway.fgn.academy is the canonical Railroading address (registry corrected; railway.fgn.gg recorded as legacy — redirect to set up if FGN controls it)

## External review response (2026-09-30) — plan archived in .lovable/plan/
- [x] Foundation schema: points ledger fields (origin, program, org, award flow, reversal), redemption options + requests, task stages, "needs practice" result, outbound origin/causation, versioned program requirements, balance view
- [x] A1 Enforce award flow in credential/XP/badge triggers + tests (guard blocks evidence_model; legacy flow accepted)
- [x] A2 Shadow-mode sources produce no learner outcomes (live endpoint test: 202 shadow_mode, zero credentials, attempt recorded; positive control)
- [x] A3 Outbound enqueue skips events originating at the target site (Play-origin skipped, Academy-origin enqueued — tested)
- [ ] A4 Scripted regression suite (duplicate, out-of-order, unmapped, cross-org, withdrawn, outage)
- [x] A5 Per-program integration health (integration-health function + admin panel; 401 unauthenticated, 200 admin, all programs/sources pass)
- [ ] B Merits passport-outbox review (read-only)
- [ ] C Stage tagging UI, needs-practice review action, Merits requirement mapping, 4-section Skill Passport, coach context
- [ ] D Homepage program cards/entry choices, Workspace order, pre-activity panel, cross-site return path, registry/offering admin screens
- [ ] D2 Points: redemption request flow + balance page; per-program stores later (FGN.GG prizes, Merits badges, apprenticeship steps)
- [ ] E Pilot journey: Heavy Equipment & Construction only, reusing Excavation & Trenching (Construction interpretation), full journey incl. pathway-step redemption; all other programs deferred
- [x] Decisions resolved: keep the no-time rule (difficulty/requirements shown instead); Decision 4 = partner evidence approvals recorded as supporting evidence only, no credential or XP

## Third-party review response (2026-10-01)
- [x] Unverified signatures recorded only (no learner outcome); failed deliveries retry on same attempt
- [x] Unknown-learner challenge completions queued for retry; account linking triggers retry
- [x] Integration health: five honest states; outbound query fixed (delivered_at)
- [x] Passport: no placeholder 50.0 score / fake org average; records grouped by earning type
- [x] Full return address kept through sign-in and email confirmation; Join opens sign-up
- [x] Valid-signature + missing-secret live tests
- [x] Retry-to-exactly-one-outcome via verified account link
- [x] Contract inventory 2026-10-01.2
- [x] Atomic delivery claim, quarantine, supporting-evidence record, generic credential uniqueness
- [x] Pilot reward rule + atomic redemption/refund functions (redemption concurrency test pending signed-in learner)
- [x] Exact return-destination allowlist + expiring sign-in intent
- [x] Passport corrections on share page, embed, PDF, credential API
- [ ] Merits read-only compatibility review before org-achievement intake contract
- [ ] Stages 3-6: program discovery, admin registry tools, points UX, pilot, Merits review

## Marketplace rebuild — Stage 1 (2026-10-09)

- [x] Discipline / application / link registry, backfilled from programs (same IDs)
- [x] Public feed adds disciplines[] and applications[] (contract 2026-10-09.1, additive)
- [x] Marketplace home rows, /apps with filters, /disciplines/:key, /apps/:key, /programs redirects
- [x] Platform-admin Marketplace Catalog editor
- [x] FGN.GG listed as Competition; challenge connection untouched
- [ ] Stage 2: shared sign-in per subdomain (needs each site owner)
- [ ] Confirm Merits scope label with its owner

## Marketplace rebuild — Stage 2 (shared sign-in)

- [x] Site owner named: darcy@fgn.gg owns every app site (Merits, Maritime, Sim Racing, Railway, etc.) — handshake no longer blocked
- [ ] Academy as single sign-in for each subdomain (OAuth consent + return-to-app), coordinated with darcy@fgn.gg
- [ ] Capability file per app (what it reads/writes against the Academy record)
- [x] "My Academy apps" row in the Workspace (no site owner needed)

## Marketplace app identities (2026-10-10)

- [x] Image-led cards grouped by Academy Discipline
- [x] Industry cover assigned to every current app listing
- [x] App cover reused as the app detail identity banner
- [x] Platform-admin cover, accent, tagline and description editor with preview
- [x] Remove the duplicate learner-facing SIM Categories sidebar group while preserving SIM admin and Work Order category behavior
- [x] Link supported simulations from app and discipline pages to their existing industry hubs
- [x] Phase 4: Studio → Academy course submissions (studio-submit function, studio_submissions table, admin review inbox, status route, contract docs, external Work Order generation)

## Work Order authoring direction (2026-10-10, owner-stated)

- [ ] Desired flow: pick an industry (My Academy App) first, then generate the Work Order in studio.fgn.gg; import from fgn.gg/challenges remains a second path. Configurator's direct Create dialog is independent of Studio today — assess whether to route authoring through Studio submissions.

## Studio-first authoring (approved 2026-10-10)
- [x] Create in Studio picker (industry app first), Review Inbox rename, Work Orders "Create" goes to Studio
- [x] Submissions carry app + destinations (contract 2026-10-10.2)
- [x] Admin menu merged: Simulations, Challenges, Integrations; Breakroom Mapper retired
- [ ] Course Builder retirement — blocked on first real Studio package passing joint test (Darcy)
- [ ] Studio side: destination selection, app launch values, Edit in Studio — Darcy (FGN Creative Hub)
- [ ] Remove FGN.GG import button once Studio distribution to FGN.GG is live
- [ ] Hierarchy optimizations: curation by app, app-scoped admin filters, community landing per app, reporting by app
- [x] Simplified role-aware sidebar: Academy Operations hubs, community operations, legacy mappings nested, duplicate Configurator/Students/Guide links retired
- [x] Admin Overview is task-oriented; large metrics appear only on Overview
- [x] Review Inbox and Content Operations filters by Academy app; Work Orders expose Edit in Studio links
- [x] Studio course-sending permission: can_submit_courses flag + submissions:create:courses scope, submissionType on studio-submit, standalone inactive course on approval, contract 2026-10-10.3, live-tested (403 without scope, 201 with, WO regression on 2026-10-10.1, admin approval → unpublished course)

## Database load reduction (2026-11-07)

- [x] Daily cleanup keeps 7 days of job history; old history removed and compacted
- [x] Retry list starts on add instead of every-2-minute checks (daily safety net only)
- [x] AI tutor settings kept for 5 minutes; admin badges refresh every 5 minutes
- [x] Breakroom integration retired: check stopped, functions and keys removed, all Breakroom screens and help text removed (past records kept)

## SimRecruiter V1 — Step 1 credential and consent foundation (2026-11-26)
- [x] Capture before-state; consolidate three duplicate credential pairs and archive removed IDs
- [x] Correct FS25 Bronze and CS Bronze game titles only where source records support them; remove smoke-test credential; leave seven empty skills lists empty
- [x] Enforce one credential per passport + external result reference, including legacy rows; partner, SCORM, challenge and internal ingestion skip duplicates
- [x] Reset all passports private; add recruiter-messaging opt-in default off and force it off when sharing turns off
- [x] Replace username-bearing share links with opaque random links; do not build record endpoint, SEE delivery, or messaging
- [x] Verify before/after credentials and switches; report remaining Darcy decisions
- [ ] Later steps: Darcy supplies stable SEE experience IDs/mappings and evidence-backed partner/lobby provenance, and approves record/message wording through /approvals
- Verification: duplicate insert refused and temporary row removed; consent transitions passed; link-generator and safe-redirect tests passed. The stale preview module prevented a valid browser Share-button check.

## Pre-Step 2 tasks (2026-11-27)
- [x] Three SEE SIM Work Order submissions approved by Darcy as inactive drafts with no skills:
  - `Black Mountain Challenge`: Work Order `5061a959-4b61-4f92-9cab-411e985d991e`
  - `Patterson Lake Challenge`: Work Order `91232c9e-689d-4f3f-b5c7-9dba8306eaf8`
  - `Precision Planting`: Work Order `7b8b0ffb-e8e2-45eb-a82c-55471db09e67`
- [x] Live Share check (Step 1) passed on `fgn.academy`; QA Passport reset to private

## SimRecruiter V1 — Step 2a, 2b, 2c (2026-11-27)
- [x] 2a: Replaced Share button with two switches ("Show my record to recruiters on SimRecruiter" and "Let recruiters message me" disabled while sharing is off), private link display with Copy link + Make a new link, exact copy toast, immediate block on off
- [x] 2b: Removed Employability Score, five profile scores, and career readiness from public/other-user passport views while preserving them on the player's own passport
- [x] 2c: Deployed uncached `private-record` endpoint returning only display_name, verified_results (title, full game name, industry, date, skills_verified), and proof with check date; live consent check; refuses immediately when sharing is off
- [x] Reran security scans (`run_security_scan`, `dependency_scan`, `linter`) and browser-checked the 11 tightened access rules across main learner and admin pages (also fixed a null-title sort bug on Activity Mapping)
- [ ] Re-run Share check on live `https://fgn.academy` once Darcy publishes Step 2a/2b (verified end-to-end on preview; awaiting Publish for live domain)
- [ ] Adjust sharing card layout if user uploads prototype screen 1 screenshot
- [ ] Messaging (20/day + 1 open per player, player replies from own email) and SEE result delivery — waiting for separate go-ahead and Darcy's /approvals wording sign-off

## Step 2 verification refresh (2026-11-28)
- [x] Fixed and marked 29 selected deep-scan findings: protected private database helpers, removed email-only owner promotion and learner credential writes, guarded role/app authority, secured retries, retired BBW adapter, bound publishing scope, validated challenge lookups/tutor roles, sanitized briefing markup and secured generated codes
- [x] Approved remaining security restrictions implemented and service/database verified: verified invitation acceptance, administrator-approved webhook destinations, and learner sign-in for external SCORM completion checks; only the three selected findings changed
- [ ] Browser verification of the new destination-approval dialog — blocked by localhost serving the previous control; authenticated approval/readback and URL-change revocation verified through live requests
- [x] Rechecked existing 2a/2b controls in preview: exact copy toast, opaque link rotation, immediate revoked-link block, messaging reset and private cleanup
- [x] Rechecked deployed private response: exact top-level allow-list, no-store, sharing-off 404; five populated-payload tests pass
- [x] Main learner pages checked without failed data requests or page errors
- [x] Temporary organization-only admin checked on Acme Broadband dashboard, setup and People; all eleven tightened tables return successful reads, with three platform-only tables empty
- [ ] Organization-admin cold deep links redirect to Workspace before organization context resolves; warmed navigation works. Remaining organization management screens need stronger content-state verification
- [x] Deep scan completed; selected-fix verification passed 12 input/privacy tests, 13 database grant assertions, live anonymous/cross-user refusals, admin/developer elevation checks, automatic retry wakeup, and learner/community-admin browser checks
- [ ] Live Step 2 Share screenshots — blocked on Darcy publishing the new screens; live currently has no new switches
- [ ] Exact prototype matching — blocked on screen 1 upload; artifact requires sign-in
- [ ] Visitor-facing wording sign-off — Darcy's /approvals; messaging delivery remains unbuilt
