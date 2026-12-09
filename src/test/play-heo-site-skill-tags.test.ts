import { describe, it, expect } from "vitest";
import { readFileSync } from "fs";
import path from "path";

const root = path.resolve(__dirname, "../..");
const read = (p: string) => readFileSync(path.join(root, p), "utf8");

const HEO_SITE = [
  "heo:earthmoving", "heo:equipment-familiarity", "heo:contract-completion", "heo:safe-driving",
  "heo:road-construction", "heo:mobile-crane-operation", "heo:concrete-placement", "heo:pre-operation-inspection",
  "heo:excavator-operation", "heo:wheel-loader-operation", "heo:dozer-grade-control", "heo:rigging-fundamentals",
  "site:multi-phase-building", "site:trench-excavation", "site:demolition-debris", "site:construction-sequencing",
];

function patternIn(src: string): RegExp {
  const m = src.match(/\/\^\((?:fiber\|osha[^)]*)\):\[a-z0-9-\]\+\$\//);
  if (!m) throw new Error("pattern not found");
  return new RegExp(m[0].slice(1, -1));
}

describe("Play heo:/site: skill tags (pairs with guild-hall-maker #14)", () => {
  it.each([
    "supabase/functions/play-webhook-receiver/index.ts",
    "supabase/functions/sync-challenge-completion/index.ts",
    "supabase/functions/_shared/learning-source/handlers.ts",
  ])("%s accepts heo:/site: and keeps the old namespaces", (file) => {
    const re = patternIn(read(file));
    for (const t of HEO_SITE) expect(re.test(t), t).toBe(true);
    for (const t of ["fiber:splicing", "osha:focus-four", "cdl:pre-trip", "gaming:aim", "difficulty:expert"]) {
      expect(re.test(t), t).toBe(true);
    }
    expect(re.test("unknown:thing")).toBe(false);
    expect(re.test("HEO:earthmoving")).toBe(false);
  });

  it("migration 0019 lists all 16 tags and only inserts missing rows", () => {
    const sql = read("drizzle/migrations/0019_play_heo_site_skill_tags.sql");
    for (const t of HEO_SITE) expect(sql.includes(`'${t}'`), t).toBe(true);
    expect(sql).toMatch(/skill_tag_pattern = '\^\(fiber\|osha\|cdl\|gaming\|difficulty\):/);
    expect(sql).not.toMatch(/\bDELETE\b/i);
  });
});
