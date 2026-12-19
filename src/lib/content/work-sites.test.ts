import { describe, it, expect, vi } from "vitest";
import { statSync } from "node:fs";
import path from "node:path";

/**
 * 154.7 Part B — the 58 demo/product sites published to /work.
 *
 * Guards the facts that the page and its budget depend on: every published demo
 * is a non-client entry with a working live URL, a trade group the page knows,
 * and a hero screenshot that exists on disk and stays within the ~80 KB budget
 * the /work route is measured against (CLAUDE.md perf budgets). The site list is
 * owner-confirmed (docs/content/facts.md, Anju 2026-12-17).
 */

vi.mock("server-only", () => ({}));

const { getWork } = await import("./index");

const TRADE_GROUPS = new Set([
  "Food & drink",
  "Hotels, stays & travel",
  "Shops & retail",
  "Health & clinics",
  "Beauty & wellness",
  "Home services & trades",
  "Cars & transport",
  "Property, events & other",
]);

const MAX_HERO_BYTES = 80 * 1024;

describe("154.7 demo/product work entries", () => {
  it("publishes exactly 58 non-client demo/product sites", async () => {
    const demos = (await getWork({ includeDrafts: false })).filter(
      (w) => !w.isClientWork,
    );
    expect(demos).toHaveLength(58);
    expect(demos.every((w) => w.client === null)).toBe(true);
  });

  it("gives every demo a trade group the page groups by, a live URL and alt text", async () => {
    const demos = (await getWork({ includeDrafts: false })).filter(
      (w) => !w.isClientWork,
    );
    for (const w of demos) {
      expect(TRADE_GROUPS.has(w.industry), `unknown group for ${w.slug}: ${w.industry}`).toBe(
        true,
      );
      expect(w.url, `missing url for ${w.slug}`).toMatch(/^https?:\/\//);
      expect(w.services.length).toBeGreaterThan(0);
      expect(w.heroImage, `missing hero for ${w.slug}`).not.toBeNull();
      expect(w.heroImage?.alt.trim().length).toBeGreaterThan(0);
      expect(w.heroImage?.src).toMatch(/^\/images\/work\/[a-z0-9-]+\.webp$/);
    }
  });

  it("keeps every hero screenshot on disk and within the ~80 KB budget", async () => {
    const demos = (await getWork({ includeDrafts: false })).filter(
      (w) => !w.isClientWork,
    );
    for (const w of demos) {
      const src = w.heroImage!.src; // e.g. /images/work/kaolin.webp
      const disk = path.join(process.cwd(), "public", src);
      const size = statSync(disk).size; // throws if missing
      expect(size, `${w.slug} hero over budget: ${Math.round(size / 1024)} KB`).toBeLessThanOrEqual(
        MAX_HERO_BYTES,
      );
    }
  });
});
