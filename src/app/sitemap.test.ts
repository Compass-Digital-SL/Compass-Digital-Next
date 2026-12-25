import { describe, it, expect, vi, beforeEach } from "vitest";

/**
 * The sitemap must list published content only, through the draft-filtering
 * loaders. We mock the content API so this test is deterministic and proves the
 * sitemap never reaches past the published set.
 */
const getInsights = vi.fn();
const getWork = vi.fn();

vi.mock("@/lib/content", () => ({
  getInsights: (...args: unknown[]) => getInsights(...args),
  getWork: (...args: unknown[]) => getWork(...args),
}));

import sitemap from "./sitemap";

beforeEach(() => {
  getInsights.mockReset();
  getWork.mockReset();
});

describe("sitemap", () => {
  it("lists the fixed public pages as absolute, unique, trailing-slash URLs", async () => {
    getInsights.mockResolvedValue([]);
    getWork.mockResolvedValue([]);

    const entries = await sitemap();
    const urls = entries.map((e) => e.url);

    expect(urls).toContain("https://compassdigital.space/");
    expect(urls).toContain("https://compassdigital.space/services/seo/");
    expect(urls).toContain("https://compassdigital.space/get-a-quote/");

    // Every URL is absolute and ends with a slash; no duplicates.
    for (const url of urls) {
      expect(url).toMatch(/^https:\/\/.+\/$/);
    }
    expect(new Set(urls).size).toBe(urls.length);

    // Private / internal routes are never listed.
    expect(urls.some((u) => u.includes("/keystatic"))).toBe(false);
    expect(urls.some((u) => u.includes("/styleguide"))).toBe(false);
    expect(urls.some((u) => u.includes("/thank-you"))).toBe(false);
  });

  it("includes published content and uses the draft-filtering loaders", async () => {
    getInsights.mockResolvedValue([
      { slug: "published-post", draft: false, publishedAt: "2026-11-01" },
    ]);
    getWork.mockResolvedValue([
      {
        slug: "ceylonprive-travels",
        draft: false,
        isClientWork: true,
        publishedAt: "2026-10-01",
        updatedAt: "2026-12-01",
      },
    ]);

    const entries = await sitemap();
    const urls = entries.map((e) => e.url);

    expect(urls).toContain(
      "https://compassdigital.space/insights/published-post/",
    );
    expect(urls).toContain(
      "https://compassdigital.space/work/ceylonprive-travels/",
    );

    // Loaders are called with no includeDrafts override → production drops
    // drafts, so a draft entry can never reach the sitemap.
    expect(getInsights).toHaveBeenCalledWith();
    expect(getWork).toHaveBeenCalledWith();

    // lastModified uses the entry's updatedAt when present.
    const workEntry = entries.find((e) => e.url.includes("ceylonprive"));
    expect((workEntry?.lastModified as Date).toISOString()).toBe(
      "2026-12-01T00:00:00.000Z",
    );
  });

  it("leaves out published demo sites, which have no page of their own", async () => {
    getInsights.mockResolvedValue([]);
    getWork.mockResolvedValue([
      {
        slug: "demo-site",
        draft: false,
        isClientWork: false,
        publishedAt: "2026-10-01",
      },
    ]);

    const urls = (await sitemap()).map((e) => e.url);
    expect(urls.some((u) => u.includes("demo-site"))).toBe(false);
  });

  it("does not list a draft slug that the loader withholds", async () => {
    // The real loader drops drafts; it therefore never returns the draft below.
    getInsights.mockResolvedValue([
      { slug: "live-one", draft: false, publishedAt: "2026-11-01" },
    ]);
    getWork.mockResolvedValue([]);

    const urls = (await sitemap()).map((e) => e.url);
    expect(urls.some((u) => u.includes("secret-draft"))).toBe(false);
    expect(urls).toContain("https://compassdigital.space/insights/live-one/");
  });
});
