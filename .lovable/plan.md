# Fix: Approve / Needs revision / Reject fail in the Review Inbox

## What is wrong
Clicking Approve shows "Failed to send a request to the Edge Function". The Review Inbox on fgn.academy calls the submission service's review step from the browser. That service only answers browsers from origins registered for Studio apps (studio.fgn.gg). fgn.academy itself is never on that list, so the browser blocks the call before it reaches the server. Nothing gets approved, so no Work Orders are created. This affects all three buttons and every submission, not only the SEE SIM ones.

## Fix
1. In the submission service, treat the review step separately from Studio traffic: allow Academy's own sites (https://fgn.academy, https://www.fgn.academy, the published lovable.app URL and the preview URL) for the review step only, both on the preflight check and on the response.
2. Studio submission rules stay unchanged: studio.fgn.gg remains the only approved browser origin for submitting and status checks. Reviewer permission checks (signed-in platform admin) stay as they are.
3. Show the real server message in the Review Inbox toast instead of the generic error, so future failures are readable.
4. Deploy the service, then approve the three pending submissions only after Darcy clicks Approve (I will not approve on her behalf), and report the three Work Order ids. Confirm each is inactive, unpublished, with no skills.

## Checks
- Preflight from https://fgn.academy to the review step returns the allow header; from an unknown origin it does not.
- Submit from studio.fgn.gg still works; submit from fgn.academy is still refused.
- Approve works in the browser for a platform admin; a learner is refused.

## Technical details
- `supabase/functions/studio-submit/index.ts`: in the OPTIONS branch, when route head is `review`, pass an Academy origin allow-list to `corsFor`; same list at line ~200 instead of `null`.
- `src/pages/admin/StudioSubmissions.tsx`: read `FunctionsHttpError.context` for the error text.
