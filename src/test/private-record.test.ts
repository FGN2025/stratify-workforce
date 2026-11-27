import { describe, it, expect } from 'vitest';
import {
  buildPrivateRecordPayload,
  getFullGameName,
  isVerifiedResult,
  sanitizeDisplayName,
} from '../../supabase/functions/_shared/private-record';
import { createOpaquePassportSlug, getFullGameName as getFrontendGameName } from '@/lib/passport-sharing';

describe('Private record payload allow-list (Step 2c)', () => {
  it('returns only display_name, verified_results (5 fields) and proof with check date', () => {
    const checkedAt = new Date('2026-11-27T20:00:00.000Z');
    const payload = buildPrivateRecordPayload({
      username: 'Jake_Trucker',
      checkedAt,
      credentials: [
        {
          title: 'Challenge Completed: FS25 - Bronze Challenge',
          credential_type: 'skill_verification',
          game_title: 'Farming_Sim',
          issued_at: '2026-05-11T14:13:17.726Z',
          skills_verified: ['precision-seeding', 'field-safety'],
          metadata: {
            score: 98,
            xp_earned: 250,
            user_email: 'jake@example.com',
            steam_id: '76561198000000000',
            tenant_name: 'ACME Broadband',
            lobby: 'Yuma lobby',
          },
        },
        {
          title: 'Black Mountain Challenge',
          credential_type: 'skill_verification',
          game_title: 'SEE_SIM',
          issued_at: '2026-11-27T18:00:00.000Z',
          skills_verified: [],
          metadata: { applicationSlug: 'sim-racing', see_status: 'Passed' },
        },
      ],
    });

    expect(Object.keys(payload).sort()).toEqual(['display_name', 'proof', 'verified_results']);
    expect(payload.display_name).toBe('Jake_Trucker');
    expect(payload.proof).toEqual({
      line: 'Verified by FGN Academy',
      checked_at: '2026-11-27T20:00:00.000Z',
    });

    expect(payload.verified_results).toHaveLength(2);
    for (const item of payload.verified_results) {
      expect(Object.keys(item).sort()).toEqual([
        'date',
        'game_name',
        'industry',
        'skills_verified',
        'title',
      ]);
    }

    expect(payload.verified_results[0]).toEqual({
      title: 'Challenge Completed: FS25 - Bronze Challenge',
      game_name: 'Farming Simulator 25',
      industry: 'Agriculture',
      date: '2026-05-11',
      skills_verified: ['precision-seeding', 'field-safety'],
    });
    expect(payload.verified_results[1]).toEqual({
      title: 'Black Mountain Challenge',
      game_name: 'SEE SIM',
      industry: 'Motorsports & Vehicle Dynamics',
      date: '2026-11-27',
      skills_verified: [],
    });

    const serialized = JSON.stringify(payload).toLowerCase();
    for (const forbidden of [
      'score',
      'employability',
      'readiness',
      'xp',
      'email',
      'jake@example.com',
      'steam',
      '76561198000000000',
      'partner',
      'acme',
      'lobby',
      'yuma',
      'beamng',
      'allow_recruiter_messages',
    ]) {
      expect(serialized).not.toContain(forbidden);
    }
  });

  it('excludes failed, incomplete, and practice SEE results', () => {
    expect(
      isVerifiedResult({
        title: 'Black Mountain Challenge',
        credential_type: 'skill_verification',
        game_title: 'SEE_SIM',
        issued_at: '2026-11-27T18:00:00.000Z',
        skills_verified: [],
        metadata: { see_status: 'Failed' },
      }),
    ).toBe(false);

    expect(
      isVerifiedResult({
        title: 'Precision Planting',
        credential_type: 'skill_verification',
        game_title: 'SEE_SIM',
        issued_at: '2026-11-27T18:00:00.000Z',
        skills_verified: [],
        metadata: { see_status: 'Incomplete' },
      }),
    ).toBe(false);

    expect(
      isVerifiedResult({
        title: 'Practice Run',
        credential_type: 'skill_verification',
        game_title: 'SEE_SIM',
        issued_at: '2026-11-27T18:00:00.000Z',
        skills_verified: [],
        metadata: { is_practice: true },
      }),
    ).toBe(false);
  });

  it('never leaks an email address in display_name', () => {
    expect(sanitizeDisplayName('player@example.com')).toBe('Operator');
    expect(sanitizeDisplayName('   ')).toBe('Operator');
    expect(sanitizeDisplayName('RacerX')).toBe('RacerX');
  });

  it('maps game keys to full game names identically across frontend and backend', () => {
    expect(getFullGameName('Farming_Sim')).toBe('Farming Simulator 25');
    expect(getFrontendGameName('Farming_Sim')).toBe('Farming Simulator 25');
    expect(getFullGameName('SEE_SIM')).toBe('SEE SIM');
    expect(getFrontendGameName('SEE_SIM')).toBe('SEE SIM');
    expect(getFullGameName('ATS')).toBe('American Truck Simulator');
    expect(getFrontendGameName('ATS')).toBe('American Truck Simulator');
  });

  it('generates opaque 64-char hex share slugs with no username', () => {
    const a = createOpaquePassportSlug();
    const b = createOpaquePassportSlug();
    expect(a).toMatch(/^[a-f0-9]{64}$/);
    expect(b).toMatch(/^[a-f0-9]{64}$/);
    expect(a).not.toBe(b);
  });
});