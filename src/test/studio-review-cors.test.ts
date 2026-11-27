import { describe, it, expect } from "vitest";
import { ACADEMY_REVIEW_ORIGINS, corsFor } from "../../supabase/functions/_shared/studio-auth";

describe("studio-submit review CORS policy", () => {
  it("allows fgn.academy and www.fgn.academy on the review route", () => {
    expect(corsFor("https://fgn.academy", false, ACADEMY_REVIEW_ORIGINS)["Access-Control-Allow-Origin"]).toBe(
      "https://fgn.academy",
    );
    expect(corsFor("https://www.fgn.academy", false, ACADEMY_REVIEW_ORIGINS)["Access-Control-Allow-Origin"]).toBe(
      "https://www.fgn.academy",
    );
  });

  it("omits Allow-Origin for unknown origins on the review route", () => {
    expect(
      corsFor("https://evil.example.com", false, ACADEMY_REVIEW_ORIGINS)["Access-Control-Allow-Origin"],
    ).toBeUndefined();
  });

  it("keeps Studio submission origins restricted to studio.fgn.gg and rejects fgn.academy", () => {
    const studioOrigins = ["https://studio.fgn.gg"];
    expect(corsFor("https://studio.fgn.gg", false, studioOrigins)["Access-Control-Allow-Origin"]).toBe(
      "https://studio.fgn.gg",
    );
    expect(corsFor("https://fgn.academy", false, studioOrigins)["Access-Control-Allow-Origin"]).toBeUndefined();
  });

  it("allows Supabase web client headers in preflight responses", () => {
    const allowHeaders = corsFor("https://fgn.academy", false, ACADEMY_REVIEW_ORIGINS)[
      "Access-Control-Allow-Headers"
    ];
    expect(allowHeaders).toContain("authorization");
    expect(allowHeaders).toContain("apikey");
    expect(allowHeaders).toContain("x-client-info");
    expect(allowHeaders).toContain("x-supabase-client-platform");
  });
});