import { describe, it, expect } from "vitest";
import {
  insightSchema,
  workSchema,
  testimonialSchema,
} from "./schema";

const baseInsight = {
  title: "A title",
  slug: "a-title",
  summary: "A short summary shown on Google.",
  category: "general" as const,
  publishedAt: "2026-01-02",
  draft: true,
  heroImage: null,
};

describe("insightSchema", () => {
  it("accepts a valid draft with no hero image", () => {
    expect(insightSchema.parse(baseInsight).slug).toBe("a-title");
  });

  it("rejects a missing title", () => {
    const noTitle: Record<string, unknown> = { ...baseInsight };
    delete noTitle.title;
    expect(insightSchema.safeParse(noTitle).success).toBe(false);
  });

  it("rejects an empty summary", () => {
    expect(
      insightSchema.safeParse({ ...baseInsight, summary: "" }).success,
    ).toBe(false);
  });

  it("rejects a bad slug", () => {
    expect(
      insightSchema.safeParse({ ...baseInsight, slug: "Not A Slug" }).success,
    ).toBe(false);
  });

  it("rejects a bad date", () => {
    expect(
      insightSchema.safeParse({ ...baseInsight, publishedAt: "25-11-2026" })
        .success,
    ).toBe(false);
  });

  it("requires a hero image when published", () => {
    const result = insightSchema.safeParse({ ...baseInsight, draft: false });
    expect(result.success).toBe(false);
  });

  it("accepts a published insight with a complete hero image", () => {
    const result = insightSchema.safeParse({
      ...baseInsight,
      draft: false,
      heroImage: { src: "/hero.webp", alt: "A description" },
    });
    expect(result.success).toBe(true);
  });

  it("rejects a hero image with empty alt text", () => {
    const result = insightSchema.safeParse({
      ...baseInsight,
      heroImage: { src: "/hero.webp", alt: "" },
    });
    expect(result.success).toBe(false);
  });
});

const baseWork = {
  title: "CeylonPrivé",
  slug: "ceylonprive-travels",
  summary: "A case study summary.",
  client: "CeylonPrivé Travels (Pvt) Ltd",
  isClientWork: true,
  industry: "Travel & tourism",
  services: ["Website design & development"],
  url: "https://example.com/",
  result: null,
  publishedAt: "2023-01-01",
  draft: true,
  heroImage: null,
};

describe("workSchema", () => {
  it("accepts a valid draft case study", () => {
    expect(workSchema.parse(baseWork).slug).toBe("ceylonprive-travels");
  });

  it("requires at least one service", () => {
    expect(
      workSchema.safeParse({ ...baseWork, services: [] }).success,
    ).toBe(false);
  });

  it("requires a client name when it is client work", () => {
    expect(
      workSchema.safeParse({ ...baseWork, isClientWork: true, client: null })
        .success,
    ).toBe(false);
  });

  it("allows a demo site with no client", () => {
    expect(
      workSchema.safeParse({ ...baseWork, isClientWork: false, client: null })
        .success,
    ).toBe(true);
  });

  it("rejects a malformed url", () => {
    expect(
      workSchema.safeParse({ ...baseWork, url: "not-a-url" }).success,
    ).toBe(false);
  });
});

const baseTestimonial = {
  slug: "buddhima-pallawala",
  name: "Buddhima Pallawala",
  business: "CeylonPrivé Travels (Pvt) Ltd",
  quote: "Great experience.",
  permissionConfirmed: false,
  linkedCaseStudy: "ceylonprive-travels",
  publishedAt: "2023-01-01",
  draft: true,
};

describe("testimonialSchema", () => {
  it("accepts a valid draft without permission", () => {
    expect(testimonialSchema.parse(baseTestimonial).name).toBe(
      "Buddhima Pallawala",
    );
  });

  it("cannot be published without permission confirmed", () => {
    const result = testimonialSchema.safeParse({
      ...baseTestimonial,
      draft: false,
      permissionConfirmed: false,
    });
    expect(result.success).toBe(false);
  });

  it("can be published once permission is confirmed", () => {
    const result = testimonialSchema.safeParse({
      ...baseTestimonial,
      draft: false,
      permissionConfirmed: true,
    });
    expect(result.success).toBe(true);
  });

  it("requires name and business", () => {
    expect(
      testimonialSchema.safeParse({ ...baseTestimonial, name: "" }).success,
    ).toBe(false);
    expect(
      testimonialSchema.safeParse({ ...baseTestimonial, business: "" }).success,
    ).toBe(false);
  });
});
