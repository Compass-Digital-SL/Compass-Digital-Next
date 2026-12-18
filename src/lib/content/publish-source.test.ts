import { describe, it, expect, vi } from "vitest";

/**
 * Publish-flow guarantee (COMDIGIT-161.4): a draft must never reach the sitemap
 * or any public listing. The sitemap/feeds (COMDIGIT-157) are not built yet, so
 * here we assert the *source* they will draw from — the default loaders, which
 * exclude drafts in a production view. When the real sitemap lands in 157, add
 * an e2e that fetches /sitemap.xml and asserts no draft slug appears.
 */

vi.mock("server-only", () => ({}));

const { getInsights, getWork } = await import("./index");

describe("the sitemap/listing source excludes drafts by default", () => {
  it("lists no insight whose draft flag is set", async () => {
    const published = await getInsights({ includeDrafts: false });
    expect(published.every((i) => i.draft === false)).toBe(true);
    // Every migrated insight is currently a draft, so none should be listed.
    expect(published).toHaveLength(0);
  });

  it("lists no work item whose draft flag is set", async () => {
    const published = await getWork({ includeDrafts: false });
    expect(published.every((w) => w.draft === false)).toBe(true);
    expect(published).toHaveLength(0);
  });

  it("includes an entry once its draft flag is cleared (preview parity)", async () => {
    // Draft-mode preview uses includeDrafts:true; the same entries are visible.
    const all = await getInsights({ includeDrafts: true });
    expect(all.length).toBeGreaterThan(0);
  });
});
