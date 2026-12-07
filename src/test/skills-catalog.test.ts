import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { buildCatalogSections } from '@/lib/skillsCatalog';

const industries = [
  { key: 'trucking', title: 'Trucking & Logistics', default_game_titles: ['ATS'] },
  { key: 'construction', title: 'Construction', default_game_titles: ['Construction_Sim', 'Roadcraft'] },
];

describe('Skills Catalog lists every Work Order', () => {
  const workOrders = [
    { id: 'a', game_title: 'ATS' },
    { id: 'b', game_title: 'Roadcraft' },
    { id: 'c', game_title: 'Construction_Sim' },
    { id: 'd', game_title: 'SEE_SIM' }, // no industry configured
  ];
  const courses = [{ id: 'k1', title: 'Roadcraft Foundations', game_title: 'Roadcraft' }];
  const sections = buildCatalogSections({
    workOrders, courses, industries,
    links: [{ workOrderId: 'b', courseTitle: 'Roadcraft Foundations' }],
  });

  it('shows each Work Order exactly once, whether or not it belongs to a Course', () => {
    const ids = sections.flatMap((s) => s.workOrders.map((w) => w.id)).sort();
    expect(ids).toEqual(['a', 'b', 'c', 'd']);
  });

  it('groups by Industry and keeps a Work Order with no Industry visible', () => {
    expect(sections.map((s) => s.title)).toEqual(['Trucking & Logistics', 'Construction', 'SEE SIM']);
    expect(sections[1].workOrders.map((w) => w.id)).toEqual(['b', 'c']);
    expect(sections[1].courses.map((c) => c.id)).toEqual(['k1']);
  });

  it('names the Course on a Work Order that belongs to one', () => {
    const all = sections.flatMap((s) => s.workOrders);
    expect(all.find((w) => w.id === 'b')?.courseTitles).toEqual(['Roadcraft Foundations']);
    expect(all.find((w) => w.id === 'a')?.courseTitles).toEqual([]);
  });
});

describe('Section access', () => {
  const app = readFileSync(resolve(__dirname, '../App.tsx'), 'utf8');
  const guardFor = (path: string) => {
    const start = app.indexOf(`<Route path="${path}" element={`);
    expect(start, `route ${path} exists`).toBeGreaterThan(-1);
    const end = app.indexOf('<Route ', start + 1);
    const block = app.slice(start, end === -1 ? undefined : end);
    return /<(ProtectedRoute|CommunityAdminRoute|AdminRoute|DeveloperRoute)>/.exec(block)?.[1] ?? null;
  };

  it('opens Explore Programs to anyone', () => {
    for (const path of ['/apps', '/learn', '/careers']) expect(guardFor(path), path).toBeNull();
  });

  it('requires sign-in for My Learning and My Organization', () => {
    for (const path of ['/workspace', '/work-orders', '/work-orders/:id', '/profile', '/leaderboard', '/communities', '/events', '/help/student']) {
      expect(guardFor(path), path).toBe('ProtectedRoute');
    }
  });

  it('requires an admin role for Academy Operations', () => {
    for (const path of ['/admin', '/admin/:section', '/students', '/admin/community-setup']) {
      expect(guardFor(path), path).toBe('CommunityAdminRoute');
    }
    for (const path of ['/settings', '/admin/create', '/admin/studio-submissions', '/admin/course-builder', '/admin/challenge-registry']) {
      expect(guardFor(path), path).toBe('AdminRoute');
    }
  });
});
