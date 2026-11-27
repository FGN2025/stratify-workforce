export const FULL_GAME_NAMES: Record<string, string> = {
  ATS: 'American Truck Simulator',
  Farming_Sim: 'Farming Simulator 25',
  Construction_Sim: 'Construction Simulator',
  Mechanic_Sim: 'Mechanic Simulator',
  Fiber_Tech: 'Fiber-Tech Simulator',
  Roadcraft: 'Roadcraft',
  MSFS_2024: 'Microsoft Flight Simulator 2024',
  House_Flipper: 'House Flipper',
  House_Flipper_2: 'House Flipper 2',
  Electrician_Sim: 'Electrician Simulator',
  SEE_SIM: 'SEE SIM',
};

export const FALLBACK_GAME_INDUSTRIES: Record<string, string> = {
  ATS: 'Trucking & Logistics',
  Farming_Sim: 'Agriculture',
  Construction_Sim: 'Construction',
  Roadcraft: 'Construction',
  Mechanic_Sim: 'Mechanics',
  Fiber_Tech: 'Broadband',
  House_Flipper: 'Home Building',
  House_Flipper_2: 'Home Building',
  MSFS_2024: 'Aviation',
  Electrician_Sim: 'Electrical',
};

export const FALLBACK_APP_INDUSTRIES: Record<string, string> = {
  'sim-racing': 'Motorsports & Vehicle Dynamics',
  farming: 'Agriculture',
  'heavy-equipment': 'Construction & Heavy Equipment',
  'broadband-fiber': 'Broadband & Telecommunications',
  trucking: 'Trucking & Logistics',
  maritime: 'Maritime & Marine Operations',
  railroading: 'Rail & Transportation',
};

const EXCLUDED_RESULT_STATUSES = new Set([
  'failed',
  'incomplete',
  'practice',
  'draft',
  'revoked',
  'withdrawn',
]);

export interface RawCredentialRow {
  title: string;
  credential_type: string | null;
  game_title: string | null;
  issued_at: string;
  skills_verified: string[] | null;
  course_id?: string | null;
  metadata?: Record<string, unknown> | null;
  resolved_application_slug?: string | null;
  resolved_game_title?: string | null;
}

export interface PrivateRecordResult {
  title: string;
  game_name: string | null;
  industry: string | null;
  date: string;
  skills_verified: string[];
}

export interface PrivateRecordPayload {
  display_name: string;
  verified_results: PrivateRecordResult[];
  proof: {
    line: 'Verified by FGN Academy';
    checked_at: string;
  };
}

export function getFullGameName(gameTitle: string | null | undefined): string | null {
  if (!gameTitle) return null;
  return FULL_GAME_NAMES[gameTitle] ?? gameTitle.replace(/_/g, ' ');
}

export function sanitizeDisplayName(username: string | null | undefined): string {
  const trimmed = typeof username === 'string' ? username.trim() : '';
  if (!trimmed || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
    return 'Operator';
  }
  return trimmed;
}

export function isVerifiedResult(row: RawCredentialRow): boolean {
  const meta = row.metadata && typeof row.metadata === 'object' ? row.metadata : null;
  if (meta) {
    if (meta.is_practice === true) return false;
    const candidates = [meta.see_status, meta.result_status, meta.outcome, meta.status];
    for (const candidate of candidates) {
      if (typeof candidate === 'string' && EXCLUDED_RESULT_STATUSES.has(candidate.trim().toLowerCase())) {
        return false;
      }
    }
  }
  return typeof row.title === 'string' && row.title.trim().length > 0;
}

export function resolveIndustry(
  row: RawCredentialRow,
  appToIndustry: Record<string, string> = FALLBACK_APP_INDUSTRIES,
  gameToIndustry: Record<string, string> = FALLBACK_GAME_INDUSTRIES,
): string | null {
  const meta = row.metadata && typeof row.metadata === 'object' ? row.metadata : null;
  const appSlug =
    row.resolved_application_slug ??
    (typeof meta?.applicationSlug === 'string' ? meta.applicationSlug : null) ??
    (typeof meta?.application_key === 'string' ? meta.application_key : null);

  if (appSlug && appToIndustry[appSlug]) {
    return appToIndustry[appSlug];
  }

  const effectiveGame = row.game_title ?? row.resolved_game_title ?? null;
  if (effectiveGame && gameToIndustry[effectiveGame]) {
    return gameToIndustry[effectiveGame];
  }

  return null;
}

function formatIsoDate(issuedAt: string): string {
  const parsed = new Date(issuedAt);
  if (Number.isNaN(parsed.getTime())) return issuedAt.slice(0, 10);
  return parsed.toISOString().slice(0, 10);
}

export function buildPrivateRecordPayload(input: {
  username: string | null | undefined;
  credentials: RawCredentialRow[];
  checkedAt: Date;
  appToIndustry?: Record<string, string>;
  gameToIndustry?: Record<string, string>;
}): PrivateRecordPayload {
  const appMap = { ...FALLBACK_APP_INDUSTRIES, ...(input.appToIndustry ?? {}) };
  const gameMap = { ...FALLBACK_GAME_INDUSTRIES, ...(input.gameToIndustry ?? {}) };

  const verified_results: PrivateRecordResult[] = input.credentials
    .filter(isVerifiedResult)
    .map((row) => {
      const effectiveGame = row.game_title ?? row.resolved_game_title ?? null;
      const skills = Array.isArray(row.skills_verified)
        ? row.skills_verified.filter((s): s is string => typeof s === 'string' && s.trim().length > 0)
        : [];
      return {
        title: row.title.trim(),
        game_name: getFullGameName(effectiveGame),
        industry: resolveIndustry(row, appMap, gameMap),
        date: formatIsoDate(row.issued_at),
        skills_verified: skills,
      };
    });

  return {
    display_name: sanitizeDisplayName(input.username),
    verified_results,
    proof: {
      line: 'Verified by FGN Academy',
      checked_at: input.checkedAt.toISOString(),
    },
  };
}