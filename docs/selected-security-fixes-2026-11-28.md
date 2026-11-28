# Selected security fixes — November 28, 2026

## Result

29 of the 32 selected findings were fixed and marked fixed with the security findings tool. Three remain active, not ignored. No findings outside the selected list were fixed or ignored. The intentional Communities view was untouched. No independent program site or FGN.GG project was modified.

## Implemented

- Retired the BBW pull adapter with a 410 response; it no longer contacts an external database or issues credentials.
- Replaced predictable invitation-code generation with cryptographic randomness. Existing codes were not rotated.
- Replaced briefing-preview regex cleanup with DOMPurify and the existing formatted-text tag allow-list, with no attributes permitted.
- Protected private subject, membership, organization, readiness, attendance, Passport-creation and key-rotation database functions. Anonymous execution is revoked; signed-in callers need ownership or scoped authority. Privileged internal implementations are not executable by browser roles.
- Scoped leaderboard results to the owner or authorized administrator, preserving its return fields.
- Removed email-only automatic platform-owner promotion without changing Darcy's existing roles.
- Revoked learner credential writes. Trusted services still issue credentials.
- Restricted ordinary admins from granting or deleting elevated admin/owner roles.
- Guarded app creation and updates so developer ownership cannot grant credential-issuance or other privileged integration authority. Existing approved app grants were preserved.
- Required a random private dispatch credential for queue processing and continuations. The existing enqueue trigger and daily backstop read the service-only dispatch headers; no polling job was added.
- Validated challenge references and replaced interpolated challenge/credential lookups with parameterized equality or membership filters. Completion mirrors also require the learner's Passport.
- Required authenticated, scoped authorization for readiness responses; public sharing no longer grants access to private readiness calculations.
- Rejected caller-owned system, developer and tool roles in both AI conversation handlers, without changing model selection or streaming behavior.
- Checked active Work Order visibility using the caller's access before telemetry writes, and bound completion to the caller's original session. Added once-only Work Order reward event keys.
- Bound SCORM publishing to the authorized app's approved organization rather than a caller-selected organization.
- Partially hardened credential notices: dispatch is now scoped to the issuing app and redirects are refused. Destination approval remains pending, so its finding was **not** marked fixed.

## Verification

- 12 focused input/privacy tests passed.
- 13 database grant assertions passed, including inaccessible internal helper implementations.
- Live requests confirmed own-record success, anonymous refusals, cross-user 403 responses, blocked forged credential inserts, rejected AI instruction roles, protected readiness, retired-adapter 410 and unauthorized-retry 401.
- Admin attempts to grant admin/owner roles returned 403.
- Developer attempts to self-grant issuance authority on insert or update returned 403; a safe temporary app registration and its own key rotation succeeded. The temporary app was removed and its key was never printed or saved.
- A harmless retry event was automatically processed as skipped, with zero matched or replayed activities; the event was removed afterward. This verifies that authorization did not break enqueue-driven wakeup.
- Browser checks of Workspace, own Passport, Communities, Industries, Work Orders, Leaderboard and the Acme Broadband community-admin dashboard produced no failed data requests or page errors. The dashboard rendered its organization-scoped content. Temporary elevated roles and membership were removed; the test Passport was restored private with messaging off and no link.
- Build diagnostics report success. The quick database scan found no new active findings; existing ignored findings remained untouched.

## Held for confirmation

1. **Invitation acceptance:** replacing email-only acceptance with verified invitation acceptance may change signup and pending invitation flows. No auth settings or invitation trigger were changed for this finding.
2. **Webhook destinations:** administrator-approved destinations may restrict external integration URLs. There are currently no saved subscriptions, but future registration behavior changes need confirmation.
3. **External SCORM completion checks:** requiring learner sign-in changes packages that currently make anonymous checks. This handler remains unchanged pending confirmation.

These three findings remain listed and require the user's confirmation before the potentially disruptive changes are implemented. Dependency advisories were outside this selected set and were not changed. A follow-up deep scan is recommended after the remaining fixes; the current verification is not penetration testing.