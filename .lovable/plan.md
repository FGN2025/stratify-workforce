# Align the Skills Catalog with Work Orders, and open Explore Programs to visitors

## What I found

Skills Catalog and Work Orders
- The Skills Catalog lists Courses only. A Work Order appears there only if it sits inside a Course.
- There are 50 active Work Orders. 22 belong to a Course; 28 do not, so they never show in the Skills Catalog.
- Whole industries are missing from the catalog for that reason: all 5 American Truck Simulator Work Orders, both Mechanic Simulator ones, 10 of 11 Construction and 9 of 10 Roadcraft.
- The Work Orders page groups by simulator category; the Skills Catalog has no grouping at all, so the two pages cannot be compared side by side.

Explore Programs for visitors
- Industries and the Skills Catalog already open without signing in. Careers does not: it sends visitors to sign-in, although its content is already public.
- Visitors currently see no Work Orders anywhere. The visitor-safe Work Order list is refused with a "forbidden" error. It broke when private organization lookups were locked down in the recent security work: the visibility check asks for the visitor's organization, and that lookup now rejects anyone who is not signed in.
- The signed-out menu offers Discover, Courses and Communities. Communities requires sign-in, so that link is a dead end, and Careers is absent.
- Side finding: two unpublished draft Courses can be read by a signed-out visitor who asks the data service directly (they are not shown on any page). A gating rule for one certification Course is accidentally widening access to every other Course.

Restricted areas
- My Learning, My Organization and Academy Operations pages already require sign-in, and Academy Operations pages require an admin or community-admin role. I found no page in those sections that opens for a visitor. The plan adds a test so this stays true.

## What will change

1. One Skills Catalog, organized by Industry
   - The Skills Catalog shows every active Work Order, grouped by Industry in carousels, with the Courses for that Industry in the same section.
   - A Work Order that belongs to a Course shows the Course name on its card; one without a Course is listed on its own. No Work Order is hidden for lacking a Course.
   - The Work Orders page uses the same Industry grouping and the same counts, so both pages always list the same set. The Work Orders page stays the signed-in learner's working view (progress, filters, "for you").
   - Inactive drafts (Electrician Simulator, the three SEE SIM drafts) stay hidden on both until published.
   - No time estimates; XP only.

2. Explore Programs open to everyone
   - Industries, Skills Catalog and Careers open without signing in, in the visitor layout.
   - The signed-out menu becomes: Industries, Skills Catalog, Careers, Sign in. The dead Communities link is removed.
   - Visitors see Work Order cards (title, description, simulator, difficulty, XP, cover). Opening or starting one asks them to sign in and returns them to it afterwards.
   - Career readiness scores stay signed-in only.

3. Restricted sections stay restricted
   - My Learning (Workspace, Work Orders, Skill Passport, Leaderboard) and My Organization (Membership, Cohort Events, Help): signed-in accounts only.
   - Academy Operations: platform admins; community admins see only their community tools. No change to roles.
   - A test asserts each page in these sections redirects a visitor to sign-in and refuses a learner without the role.

4. Fix the draft Course exposure
   - Unpublished Courses become unreadable to visitors and learners; the certification gate keeps working as a restriction rather than an extra opening.

## Build order

1. Repair the visitor-safe Work Order list and close the draft Course exposure (database).
2. Shared "catalog by Industry" data source used by both pages.
3. Rebuild the Skills Catalog sections; regroup the Work Orders page.
4. Open Careers to visitors and update the signed-out menu.
5. Tests, then browser checks signed out, as the QA learner, and as a platform admin.

## Technical details

- `is_work_order_visible` calls `current_tenant_id(p_user)`, which now raises 42501 when `security_can_access_subject` is false (always, for anon). Change the visibility function to call `security_internal_current_tenant_id` when `p_user` is null-safe/own subject, or skip the tenant lookup when `p_user IS NULL`. Apply the same check to `is_course_visible` and `is_event_visible`. Anon keeps reading only `public_work_orders` (no base-table widening).
- `courses` policy `tech_cert_requires_technical_skills_badge` is PERMISSIVE, so it ORs with the curation policy and exposes every Course except the gated one. Recreate it as RESTRICTIVE; do the same review for `tier2_modules_require_construction_foundation` and `tier2_lessons_require_construction_foundation`.
- New hook `useSkillsCatalog`: Work Orders from `work_orders` (signed in) or `public_work_orders` (anon), Courses, Course links from `lessons.work_order_id` and `scorm_course_work_orders`, Industry from the existing game-title to application mapping used by the Work Orders page. Query key includes `session?.access_token`. If anon cannot read the link rows, add a `public_work_order_courses` projection view (work_order_id, course_id, course title) with explicit grants.
- `Learn.tsx` renders Industry sections with `HorizontalCarousel`; `WorkOrders.tsx` switches its grouping to the same hook output. Remove the hard-coded "External Training Resources" ATS block only if it duplicates an Industry section.
- `App.tsx`: remove `ProtectedRoute` from `/careers`; `Careers.tsx` uses `AcademyLayout`. `PublicLayout` nav: Industries, Skills Catalog, Careers. `AppSidebar` `publicNavItems` matches.
- Tests: one vitest for the catalog grouping (every active Work Order appears exactly once; linked ones carry their Course), one for route guards per section.

## Optional ideas

- A visitor preview page for a single Work Order instead of going straight to sign-in.
- A count on each Industry card ("12 Work Orders, 2 Courses").
