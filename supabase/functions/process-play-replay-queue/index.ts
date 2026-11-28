// Drains play_replay_queue: for each pending intent, finds matching
// play_sync_attempts rows (failed challenge.completed for a challenge_id, or
// unmapped_identity attempts for an email) and re-fires them through
// play-webhook-receiver with a valid HMAC signature so credentials are
// minted now that the blocking condition has cleared.
//
// Callers (wake-on-enqueue, no polling):
//   - trg_wake_play_replay_queue — AFTER INSERT statement trigger on
//     play_replay_queue posts here via pg_net (target in internal_dispatch_targets)
//   - daily cleanup-job-history cron — backstop only when pending rows exist
// Each call drains in batches until the queue is empty or the time budget is
// spent; if work remains it re-invokes itself once, so nothing keeps polling.
//
// Idempotency: receiver dedupes on (action, delivery_id); we delete the prior
// attempt row before re-firing so the receiver actually processes the body.

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.49.1';
import { handleAchievementEarned, resolveSource } from '../_shared/learning-source/handlers.ts';
import { hasDispatchCredential } from '../_shared/security-input.ts';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

async function hmacHex(secret: string, body: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(body));
  return Array.from(new Uint8Array(sig)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

const MAX_PER_RUN = 25;
const TIME_BUDGET_MS = 45_000;

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: corsHeaders });
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'method not allowed' }), {
      status: 405, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }

  const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
  const secret = Deno.env.get('PLAY_WEBHOOK_SECRET');
  const supabase = createClient(supabaseUrl, serviceKey);
  // The enqueue trigger holds this secret in a service-only dispatch record.
  // Public API keys are not authorization to drain private learner queues.
  const dispatchKey = req.headers.get('x-internal-dispatch-key');
  const { data: dispatchTarget, error: dispatchError } = await supabase
    .from('internal_dispatch_targets').select('headers')
    .eq('name', 'process-play-replay-queue').maybeSingle();
  if (dispatchError || !hasDispatchCredential(dispatchKey, dispatchTarget?.headers?.['x-internal-dispatch-key'])) {
    return new Response(JSON.stringify({ error: 'unauthorized' }), {
      status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
  const startedAt = Date.now();
  const results: Array<Record<string, unknown>> = [];
  let drained = 0;
  let moreRemaining = false;

  while (true) {
  const { data: intents, error: intentsErr } = await supabase
    .from('play_replay_queue')
    .select('id, reason, email, challenge_id, source_slug')
    .eq('status', 'pending')
    .order('created_at', { ascending: true })
    .limit(MAX_PER_RUN);

  if (intentsErr) {
    console.error('[process-play-replay-queue] queue read failed', intentsErr);
    return new Response(JSON.stringify({ error: 'queue read failed', detail: intentsErr.message }), {
      status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }

  if (!intents || intents.length === 0) break;
  drained += intents.length;

  for (const intent of intents) {
    await supabase
      .from('play_replay_queue')
      .update({ status: 'processing' })
      .eq('id', intent.id);

    // Non-Play sources: replay parked 'unmapped' attempts through the shared
    // credential path (contract inventory §5). Duplicate protection lives in
    // the skill_credentials unique index.
    // Every source (including Play arriving via the general receiver) first
    // replays parked general-receiver attempts.
    const general = intent.email
      ? await replayLearningSource(supabase, intent.source_slug ?? 'play', intent.email, supabaseUrl)
      : { matched: 0, replayed: 0, error: null as string | null };
    if (intent.source_slug && intent.source_slug !== 'play') {
      const r = general;
      await supabase.from('play_replay_queue').update({
        status: r.matched === 0 ? 'skipped' : r.error ? 'failed' : 'done',
        attempts_matched: r.matched,
        attempts_replayed: r.replayed,
        last_error: r.error,
        processed_at: new Date().toISOString(),
      }).eq('id', intent.id);
      results.push({ intent_id: intent.id, source: intent.source_slug, email: intent.email, ...r });
      continue;
    }

    // Find matching attempts
    let query = supabase
      .from('play_sync_attempts')
      .select('id, action, external_attempt_id, request, response, status')
      .eq('direction', 'inbound')
      .order('created_at', { ascending: true })
      .limit(50);

    if (intent.email) {
      query = query
        .like('action', 'webhook:%')
        .filter('response->>reason', 'eq', 'unmapped_identity');
    } else if (intent.challenge_id) {
      query = query
        .eq('action', 'webhook:challenge.completed')
        .eq('status', 'failed');
    }

    const { data: attempts, error: attemptsErr } = await query;
    if (attemptsErr) {
      await supabase.from('play_replay_queue').update({
        status: 'failed', last_error: attemptsErr.message, processed_at: new Date().toISOString(),
      }).eq('id', intent.id);
      results.push({ intent_id: intent.id, ok: false, error: attemptsErr.message });
      continue;
    }

    // Filter further by email / challenge id inside request payload
    const matched = (attempts ?? []).filter((a) => {
      const req = (a.request as Record<string, unknown> | null) ?? {};
      const payload = ((req.payload as Record<string, unknown> | undefined) ?? req) as Record<string, unknown>;
      const inner = (payload.payload as Record<string, unknown> | undefined)
        ?? (payload.data as Record<string, unknown> | undefined)
        ?? payload;

      if (intent.email) {
        const resp = (a.response as Record<string, unknown> | null) ?? {};
        const respEmail = (resp.email as string | undefined)?.toLowerCase();
        if (respEmail && respEmail === intent.email.toLowerCase()) return true;
        const user = (inner.user as Record<string, unknown> | undefined) ?? {};
        const innerEmail = ((user.email as string | undefined)
          ?? (inner.user_email as string | undefined) ?? '').toLowerCase();
        return innerEmail === intent.email.toLowerCase();
      }
      if (intent.challenge_id) {
        const c = (inner.challenge_id as string | undefined)
          ?? (((inner.challenge as Record<string, unknown> | undefined)?.id) as string | undefined);
        return c === intent.challenge_id;
      }
      return false;
    });

    let replayed = 0;
    let firstError: string | null = null;

    for (const a of matched) {
      const reqObj = (a.request as Record<string, unknown> | null) ?? {};
      const originalPayload = (reqObj.payload as Record<string, unknown> | undefined) ?? reqObj;
      if (!originalPayload) continue;

      // Drop prior row so receiver actually processes
      await supabase.from('play_sync_attempts').delete().eq('id', a.id);

      const rawBody = JSON.stringify(originalPayload);
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
        'X-Ecosystem-App': 'play-webhook',
        'X-Replay-Source': 'queue',
      };
      if (secret) headers['X-Play-Signature'] = await hmacHex(secret, rawBody);

      try {
        const resp = await fetch(`${supabaseUrl}/functions/v1/play-webhook-receiver`, {
          method: 'POST', headers, body: rawBody,
        });
        if (resp.ok) {
          replayed++;
        } else {
          const t = await resp.text().catch(() => '');
          firstError = firstError ?? `status=${resp.status} body=${t.slice(0, 200)}`;
        }
      } catch (err) {
        firstError = firstError ?? String(err);
      }
    }

    const finalStatus = matched.length === 0 ? 'skipped'
      : firstError ? 'failed' : 'done';

    await supabase.from('play_replay_queue').update({
      status: finalStatus,
      attempts_matched: matched.length,
      attempts_replayed: replayed,
      last_error: firstError,
      processed_at: new Date().toISOString(),
    }).eq('id', intent.id);

    results.push({
      intent_id: intent.id, reason: intent.reason,
      email: intent.email, challenge_id: intent.challenge_id,
      matched: matched.length, replayed, error: firstError,
    });
  }

  if (intents.length < MAX_PER_RUN) break;
  if (Date.now() - startedAt > TIME_BUDGET_MS) { moreRemaining = true; break; }
  }

  if (moreRemaining) {
    // Hand the rest to a fresh invocation instead of waiting for a poll.
    const next = fetch(`${supabaseUrl}/functions/v1/process-play-replay-queue`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-internal-dispatch-key': dispatchKey ?? '' },
      body: JSON.stringify({ trigger: 'continuation' }),
    }).catch((err) => console.error('[process-play-replay-queue] continuation failed', err));
    // deno-lint-ignore no-explicit-any
    const rt = (globalThis as any).EdgeRuntime;
    if (rt?.waitUntil) rt.waitUntil(next); else await next;
  }

  return new Response(JSON.stringify({ ok: true, drained, more_remaining: moreRemaining, results }), {
    status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });
});

// deno-lint-ignore no-explicit-any
async function replayLearningSource(supabase: any, slug: string, email: string | null, supabaseUrl: string) {
  if (!email) return { matched: 0, replayed: 0, error: 'no email on intent' };
  const source = await resolveSource(supabase, slug);
  if (!source) return { matched: 0, replayed: 0, error: `source ${slug} inactive` };
  const { data: rows, error } = await supabase
    .from('learning_source_pull_attempts')
    .select('id, action, request, response, error_history')
    .eq('source_slug', slug)
    .eq('direction', 'inbound')
    .in('status', ['unmapped', 'failed'])
    .filter('response->>email', 'ilike', email)
    .limit(50);
  if (error) return { matched: 0, replayed: 0, error: error.message };
  let replayed = 0;
  let firstError: string | null = null;
  for (const row of rows ?? []) {
    const req = (row.request as Record<string, unknown>) ?? {};
    const envelope = (req.payload as Record<string, unknown> | undefined) ?? req;
    const inner = (envelope.payload as Record<string, unknown> | undefined) ?? envelope;
    const action = String(row.action);
    let d: { status: number; body: unknown };
    if (action.endsWith('achievement.earned') || action.endsWith('enrollment.completed')) {
      d = await handleAchievementEarned(supabase, source, inner);
    } else if (action.endsWith('challenge.completed')) {
      // Completion uniqueness (user_id + work_order_id) prevents duplicates.
      const resp = await fetch(`${supabaseUrl}/functions/v1/sync-challenge-completion`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Ecosystem-Key': Deno.env.get('ECOSYSTEM_API_KEY') ?? '',
          'X-Ecosystem-App': source.slug,
        },
        body: JSON.stringify(inner),
      });
      d = { status: resp.status, body: await resp.json().catch(() => null) };
    } else continue;
    const unmapped = d.status === 202 && (d.body as Record<string, unknown> | null)?.reason === 'unmapped_identity';
    const ok = d.status >= 200 && d.status < 300 && !unmapped;
    // Keep the original identity fields (email, external id) on the row so a
    // later retry can still find it, and append every failure to history.
    const prev = (row.response as Record<string, unknown> | null) ?? {};
    const update: Record<string, unknown> = ok
      ? { status: 'completed', response: { ...prev, ...(d.body as Record<string, unknown> ?? {}), email: prev.email ?? null } }
      : {
          status: unmapped ? 'unmapped' : 'failed',
          response: { ...prev, last_dispatch: d.body },
          error_history: [
            ...((row.error_history as unknown[]) ?? []),
            { at: new Date().toISOString(), status: d.status, body: d.body },
          ],
        };
    await supabase.from('learning_source_pull_attempts').update(update).eq('id', row.id);
    if (ok) replayed++; else firstError = firstError ?? `status=${d.status}`;
  }
  return { matched: rows?.length ?? 0, replayed, error: firstError };
}
