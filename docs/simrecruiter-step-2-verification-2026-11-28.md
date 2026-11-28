# SimRecruiter Step 2 verification — November 28, 2026

## Release status

The Step 2a sharing switches and Step 2b scoreless public view already exist in the saved project. No feature code was changed in this verification refresh. The private record service is deployed.

The public site was last published November 27 at 03:07 UTC and has unpublished changes. A signed-in check on `https://fgn.academy/profile` found **zero new sharing switches**. The requested live Step 2 Share check cannot be completed until Darcy publishes. No publish or **Fix all** action was taken. The old live Share control cannot be removed from an already published frontend without publishing its replacement.

## Sharing verification

Preview verification used a temporary signed-in account, not a signed-out or mocked state:

- Both switches start off; recruiter messaging is disabled while sharing is off.
- Turning sharing on creates a random 64-character hexadecimal link without the username.
- Copy link shows exactly: “Link copied. Only people you send it to can see your record.”
- Make a new link changes the identifier and blocks the old link.
- Turning sharing off blocks the current link and turns recruiter messaging off.
- Turning sharing back on creates another link and leaves recruiter messaging off.
- Public preview pages do not show Employability Score or Career Readiness.
- The temporary Passport was restored to private, messaging off, with no link.
- No preview page errors occurred.

Screenshots are **preview evidence**, not live Step 2 evidence. They include sharing on, sharing off, the blocked link, and re-enabled sharing with messaging still off.

## Private record verification

Five automated tests passed, including a populated payload with Farming Simulator 25 and SEE SIM results. The tests assert the exact allowed fields and absence of scores, XP, email, Steam, partner, lobby and messaging data.

A fresh request to the deployed service returned only `display_name`, `verified_results`, and `proof`; caching headers included `no-store`. The temporary test account has no verified results, so the live request tested consent and the response envelope, while populated result content was verified by the tests. Turning sharing off caused the same link to return 404 immediately. The account was restored to private afterward.

## Learner and organization-admin checks

Learner Workspace, Skills Catalog, Industries, Motorsports discipline, Work Orders, Communities and Skill Passport opened without failed data requests or page errors.

The temporary account was granted approved **community-admin membership only**, with no platform-admin role, in Acme Broadband. Its direct community dashboard, community setup and People screens rendered. The dashboard showed Acme Broadband and its scoped member and Work Order totals. Temporary membership and active-organization selection were removed afterward.

Under this same account, all eleven tightened tables returned successful authenticated reads. Simulation activity cache, catalog versions and scoring schemes returned no rows, as required for a non-platform-admin. Empty pathways, requirements and offerings do not prove positive-row visibility; no fixture data was added to manufacture that proof.

**Incomplete coverage:** cold organization-admin deep links redirected to Workspace before organization context finished loading. Navigation after loading the direct community dashboard opened setup and People. Work Orders, Evidence and Curation still need content-state verification; lack of failed requests alone is not a complete pass. This behavior was reported, not silently treated as success or changed outside this request's scope.

## Security

- **Fix all was not pressed.** The persisted results currently provide no critical Communities-view finding to mark as intended. No other finding was ignored or changed.
- Suggested one-line reason, if that intended-view finding reappears: “This public directory intentionally exposes only approved communities’ public fields, not private organization details.”
- Quick database scan: no new active findings.
- Production dependency scan: one critical and eighteen high advisories remain; no dependency upgrades were authorized or performed.
- Deep security scan started; its completion notification is pending. This is not a claim that the app is security-clean.

## Remaining approvals and blockers

1. Darcy publishes the new screens before the live Share check and live blocked-link screenshots can run.
2. Prototype screen 1 requires sign-in; upload needed for exact visual matching.
3. Visitor-facing wording still requires Darcy's `/approvals` sign-off. Existing draft wording is not represented as approved.
4. Messaging delivery remains unbuilt pending a separate go-ahead.
5. SEE delivery remains outside this step.