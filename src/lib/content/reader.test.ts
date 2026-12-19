import { describe, it, expect, vi } from "vitest";

// The loaders are server-only; stub the marker so they can be exercised here.
vi.mock("server-only", () => ({}));

const { getInsights, getWork, getTestimonials } = await import("./index");

describe("content loaders read and validate the migrated files", () => {
  it("parses the three migrated insights (drafts included)", async () => {
    const insights = await getInsights({ includeDrafts: true });
    expect(insights.map((i) => i.slug).sort()).toEqual([
      "choosing-a-pos-system-sri-lanka",
      "get-found-on-google-sri-lanka",
      "website-cost-sri-lanka",
    ]);
  });

  it("orders insights newest first", async () => {
    const insights = await getInsights({ includeDrafts: true });
    expect(insights.at(0)?.slug).toBe("website-cost-sri-lanka"); // 2026-11-25
  });

  it("excludes the migrated drafts in a production view", async () => {
    expect(await getInsights({ includeDrafts: false })).toHaveLength(0);
    expect(await getTestimonials({ includeDrafts: false })).toHaveLength(0);
    // Work now holds the 58 published demo/product sites (154.7); the migrated
    // CeylonPrivé case study stays a draft, so it is still excluded here.
    const publishedWork = await getWork({ includeDrafts: false });
    expect(publishedWork.every((w) => !w.draft)).toBe(true);
    expect(publishedWork.some((w) => w.slug === "ceylonprive-travels")).toBe(false);
    expect(publishedWork.length).toBeGreaterThanOrEqual(58);
  });

  it("parses the CeylonPrivé case study as confirmed client work", async () => {
    const work = await getWork({ includeDrafts: true });
    const ceylon = work.find((w) => w.slug === "ceylonprive-travels");
    expect(ceylon).toBeDefined();
    expect(ceylon?.isClientWork).toBe(true);
    expect(ceylon?.client).toBe("CeylonPrivé Travels (Pvt) Ltd");
    expect(ceylon?.result).toBeNull(); // no invented result numbers
  });

  it("parses the migrated testimonial as an unpublished draft", async () => {
    const testimonials = await getTestimonials({ includeDrafts: true });
    const t = testimonials.find((x) => x.slug === "buddhima-pallawala");
    expect(t).toBeDefined();
    expect(t?.permissionConfirmed).toBe(false);
    expect(t?.draft).toBe(true);
    expect(t?.business).toBe("CeylonPrivé Travels (Pvt) Ltd");
  });
});
