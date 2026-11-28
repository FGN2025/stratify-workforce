# Selected security fixes — November 28, 2026

## Result

The original 29 fixes are now joined by the three user-approved restrictions below, covering all 32 selected findings. No findings outside the selected list were fixed or ignored. The intentional Communities view was untouched. No independent program site or FGN.GG project was modified.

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
- Credential API notices remain scoped to the issuing app; both dispatch paths now require an exact administrator-approved HTTPS destination and refuse redirects.

## Verification

- 12 focused input/privacy tests passed.
- 13 database grant assertions passed, including inaccessible internal helper implementations.
- Live requests confirmed own-record success, anonymous refusals, cross-user 403 responses, blocked forged credential inserts, rejected AI instruction roles, protected readiness, retired-adapter 410 and unauthorized-retry 401.
- Admin attempts to grant admin/owner roles returned 403.
- Developer attempts to self-grant issuance authority on insert or update returned 403; a safe temporary app registration and its own key rotation succeeded. The temporary app was removed and its key was never printed or saved.
- A harmless retry event was automatically processed as skipped, with zero matched or replayed activities; the event was removed afterward. This verifies that authorization did not break enqueue-driven wakeup.
- Browser checks of Workspace, own Passport, Communities, Industries, Work Orders, Leaderboard and the Acme Broadband community-admin dashboard produced no failed data requests or page errors. The dashboard rendered its organization-scoped content. Temporary elevated roles and membership were removed; the test Passport was restored private with messaging off and no link.
- Build diagnostics report success. The quick database scan found no new active findings; existing ignored findings remained untouched.

## Approved remaining restrictions

**Rule:** an entered email is not proof of identity, and credential notices must only go to a destination a platform administrator explicitly approved.

| Checked place | Before | Now |
|---|---|---|
| Public signup (`AuthContext`, signup invitation trigger) | Auto-confirmed signup could consume a matching email invitation | Insert never consumes an invitation; general signup settings unchanged |
| Admin invitation creation (`admin-users`, invitation hook) | Auth email sent, role granted before mailbox verification | Existing email send retained; grant waits for invited account's verified confirmation transition |
| Invitation confirmation database trigger | No confirmation handler | Consumes unexpired pending invitation once, with row lock; editable metadata never grants authority |
| Partner notice registration (`credential-api`) | Caller address immediately active | Valid public HTTPS address saved inactive; registration/re-registration clears approval |
| Platform Settings Webhooks (`WebhookManager`, `useWebhooks`) | Toggle directly activated destination | Explicit approval dialog calls platform-admin-only approval; errors shown; disabling remains available |
| Subscription database writes | No independent approval enforcement | Trigger rejects unapproved activation, blocks non-admin approval, clears approval on changed URL |
| Credential API notice dispatcher | Issuer-scoped, no redirects, but arbitrary address | Exact recorded approval required before every send |
| Internal `webhook-dispatch` | Active address accepted and redirects followed | Same shared exact-approval check; redirects refused |
| External SCORM `/check` | Anonymous email-based lookup | Valid learner session required; email must match caller; caller-scoped row access; `no-store` responses |
| SCORM `/mint` and `/status` | Trusted toolkit app key | Read and unchanged; not anonymous completion paths |
| Academy SCORM progress (`scorm-session-complete`) | Already validates learner session | Read and unchanged; outside selected finding |
| SCORM package builder/types | Describes external `/check` gate, no Academy session handoff implemented here | Read; anonymous legacy calls now receive 401. Runtime sign-in work belongs to the planned SCORM rebuild, not this security-only request |

### Follow-up verification

- Nine focused input/destination tests passed; thirteen prior database permission assertions passed.
- Privileged rollback-only verification executed the production invitation trigger against temporary fixtures: auto-confirmed signup denied, non-invited confirmation denied, unverified invitation denied, invited confirmation accepted, consumed invitation not re-awarded. Existing accepted invitations were not changed.
- The same rollback-only verification tested unapproved activation refusal, learner approval refusal, administrator approval success, and URL-change revocation. All fixture rows/roles were rolled back.
- Live authenticated requests confirmed partner registration returns 201 inactive, insecure destinations return 400, administrator approval saves exact URL/actor/date and reads back, and URL changes clear approval immediately.
- Live SCORM requests: anonymous/malformed sessions 401; another learner's email 403; own unmapped challenge 200 with `{eligible:false,completed:false}` and `Cache-Control:no-store`; learner destination approval 403.
- Edge functions deployed successfully; latest build reports success.
- Browser opened the signed-in Webhooks page with the temporary destination, but localhost continued serving the old control without the new dialog. **The new approval dialog is not browser-verified**; database/service approval was verified end-to-end. No unrelated preview configuration was changed.
- Real email-link delivery was not sent to a person; confirmation behavior was exercised using the actual production trigger and rollback-only fixtures.
- All temporary destinations/apps and administrator roles were removed; test Passport restored private, messaging off, link cleared. No outbound notice was sent.

Dependency advisories and the intentional Communities view remain untouched. No messaging service or SCORM rebuild was implemented. Existing external packages making anonymous `/check` calls must add learner sign-in during the rebuild; the new restriction is already live.