import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.49.1';
import {
  buildPrivateRecordPayload,
  FALLBACK_APP_INDUSTRIES,
  FALLBACK_GAME_INDUSTRIES,
  type RawCredentialRow,
} from '../_shared/private-record.ts';

const BASE_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0',
  Pragma: 'no-cache',
  Expires: '0',
  'X-Robots-Tag': 'noindex, nofollow',
};

function jsonResponse(body: unknown, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...BASE_HEADERS,
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
}

function extractSlug(req: Request): string | null {
  const url = new URL(req.url);
  const querySlug = url.searchParams.get('slug')?.trim();
  if (querySlug) return querySlug;

  const parts = url.pathname.split('/').filter(Boolean);
  const idx = parts.indexOf('private-record');
  const candidate = idx >= 0 ? parts[idx + 1] : parts[parts.length - 1];
  if (!candidate || candidate === 'private-record') return null;
  return decodeURIComponent(candidate).trim();
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: BASE_HEADERS });
  }

  if (req.method !== 'GET') {
    return jsonResponse({ error: 'method_not_allowed' }, 405);
  }

  const slug = extractSlug(req);
  if (!slug || slug.length < 16 || slug.length > 128 || !/^[a-zA-Z0-9_-]+$/.test(slug)) {
    return jsonResponse({ error: 'record_unavailable' }, 404);
  }

  const supabase = createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
  );

  try {
    // Live consent check on every request. Turning sharing off refuses immediately.
    const { data: passport, error: passportErr } = await supabase
      .from('skill_passport')
      .select('id, user_id, is_public, public_url_slug')
      .eq('public_url_slug', slug)
      .eq('is_public', true)
      .maybeSingle();

    if (passportErr) {
      console.error('[private-record] passport lookup error', passportErr);
      return jsonResponse({ error: 'internal_error' }, 500);
    }

    if (!passport || passport.is_public !== true || passport.public_url_slug !== slug) {
      return jsonResponse({ error: 'record_unavailable' }, 404);
    }

    const [{ data: profile }, { data: credentials }, { data: simCategories }, { data: appLinks }] =
      await Promise.all([
        supabase
          .from('profiles')
          .select('username')
          .eq('id', passport.user_id)
          .maybeSingle(),
        supabase
          .from('skill_credentials')
          .select('title, credential_type, game_title, issued_at, skills_verified, course_id, metadata')
          .eq('passport_id', passport.id)
          .order('issued_at', { ascending: false }),
        supabase
          .from('sim_categories')
          .select('title, default_game_titles'),
        supabase
          .from('application_disciplines')
          .select('is_primary, application:applications(key), discipline:disciplines(name)'),
      ]);

    const gameToIndustry: Record<string, string> = { ...FALLBACK_GAME_INDUSTRIES };
    for (const cat of simCategories ?? []) {
      if (cat?.title && Array.isArray(cat.default_game_titles)) {
        for (const g of cat.default_game_titles) {
          if (typeof g === 'string' && !gameToIndustry[g]) {
            gameToIndustry[g] = cat.title;
          } else if (typeof g === 'string') {
            gameToIndustry[g] = cat.title;
          }
        }
      }
    }

    const appToIndustry: Record<string, string> = { ...FALLBACK_APP_INDUSTRIES };
    for (const link of (appLinks ?? []) as Array<any>) {
      const appKey = link?.application?.key;
      const discName = link?.discipline?.name;
      if (typeof appKey === 'string' && typeof discName === 'string') {
        if (link.is_primary || !appToIndustry[appKey]) {
          appToIndustry[appKey] = discName;
        }
      }
    }

    const rawRows: RawCredentialRow[] = (credentials ?? []) as RawCredentialRow[];

    // Resolve work order applicationSlug / game_title if metadata references a work order
    const workOrderIds = Array.from(
      new Set(
        rawRows
          .map((r) => (r.metadata && typeof r.metadata.work_order_id === 'string' ? r.metadata.work_order_id : null))
          .filter((id): id is string => Boolean(id)),
      ),
    );
    const courseIds = Array.from(
      new Set(
        rawRows
          .filter((r) => !r.game_title && typeof r.course_id === 'string')
          .map((r) => r.course_id as string),
      ),
    );

    const [woRes, courseRes] = await Promise.all([
      workOrderIds.length > 0
        ? supabase.from('work_orders').select('id, game_title, metadata').in('id', workOrderIds)
        : Promise.resolve({ data: [] as Array<any> }),
      courseIds.length > 0
        ? supabase.from('courses').select('id, game_title').in('id', courseIds)
        : Promise.resolve({ data: [] as Array<any> }),
    ]);

    const woMap = new Map<string, { game_title: string | null; appSlug: string | null }>();
    for (const wo of (woRes.data ?? []) as Array<any>) {
      const appSlug =
        typeof wo?.metadata?.applicationSlug === 'string'
          ? wo.metadata.applicationSlug
          : typeof wo?.metadata?.application_key === 'string'
            ? wo.metadata.application_key
            : null;
      woMap.set(wo.id, { game_title: wo.game_title ?? null, appSlug });
    }

    const courseGameMap = new Map<string, string | null>();
    for (const c of (courseRes.data ?? []) as Array<any>) {
      courseGameMap.set(c.id, c.game_title ?? null);
    }

    const enrichedRows: RawCredentialRow[] = rawRows.map((row) => {
      const woId = row.metadata && typeof row.metadata.work_order_id === 'string' ? row.metadata.work_order_id : null;
      const woInfo = woId ? woMap.get(woId) : undefined;
      const courseGame = row.course_id ? courseGameMap.get(row.course_id) ?? null : null;
      return {
        ...row,
        resolved_application_slug: woInfo?.appSlug ?? null,
        resolved_game_title: woInfo?.game_title ?? courseGame,
      };
    });

    const payload = buildPrivateRecordPayload({
      username: profile?.username,
      credentials: enrichedRows,
      checkedAt: new Date(),
      appToIndustry,
      gameToIndustry,
    });

    return jsonResponse(payload, 200);
  } catch (err) {
    console.error('[private-record] unhandled error', err);
    return jsonResponse({ error: 'internal_error' }, 500);
  }
});