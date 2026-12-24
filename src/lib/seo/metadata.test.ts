import { describe, it, expect } from "vitest";
import {
  pageMetadata,
  stripBrand,
  ogImagePath,
  SITE_NAME,
} from "./metadata";

describe("stripBrand", () => {
  it("removes a trailing brand suffix", () => {
    expect(stripBrand("SEO Services | Compass Digital")).toBe("SEO Services");
  });
  it("leaves a bare title untouched", () => {
    expect(stripBrand("How to choose a POS")).toBe("How to choose a POS");
  });
});

describe("ogImagePath", () => {
  it("encodes the title into the og route", () => {
    expect(ogImagePath("SEO & Speed")).toBe("/og?title=SEO+%26+Speed");
  });
  it("adds an optional label", () => {
    expect(ogImagePath("A post", "Insight")).toBe(
      "/og?title=A+post&label=Insight",
    );
  });
});

describe("pageMetadata — curated page (brand already in title)", () => {
  const meta = pageMetadata({
    title: "SEO Services — Get Found on Google | Compass Digital",
    description: "Honest, measurable SEO.",
    path: "/services/seo/",
    brandInTitle: true,
  });

  it("uses the title verbatim (absolute, bypasses the template)", () => {
    expect(meta.title).toEqual({
      absolute: "SEO Services — Get Found on Google | Compass Digital",
    });
  });

  it("sets the canonical to the path", () => {
    expect(meta.alternates?.canonical).toBe("/services/seo/");
  });

  it("builds a website OG card with a clean (de-branded) title in the image", () => {
    const og = meta.openGraph as { type?: string; url?: string; siteName?: string };
    expect(og.type).toBe("website");
    expect(og.url).toBe("/services/seo/");
    expect(og.siteName).toBe(SITE_NAME);
    const img = (meta.openGraph?.images as { url: string }[])[0]!;
    expect(img.url).toBe("/og?title=SEO+Services+%E2%80%94+Get+Found+on+Google");
  });

  it("adds a summary_large_image twitter card pointing at the same image", () => {
    expect((meta.twitter as { card?: string }).card).toBe("summary_large_image");
    const twImg = (meta.twitter?.images as { url: string; alt?: string }[])[0]!;
    expect(twImg.url).toContain("/og?title=");
    expect(twImg.alt).toBe("SEO Services — Get Found on Google");
  });
});

describe("pageMetadata — bare title (template adds the brand)", () => {
  const meta = pageMetadata({
    title: "Choosing a POS system",
    description: "A plain guide.",
    path: "/insights/choosing-a-pos/",
    type: "article",
    publishedTime: "2026-11-01",
    modifiedTime: "2026-11-20",
    ogLabel: "Insight",
  });

  it("passes the bare title through so the layout template brands it", () => {
    expect(meta.title).toBe("Choosing a POS system");
  });

  it("marks the OG card as an article with the entry dates", () => {
    expect((meta.openGraph as { type?: string }).type).toBe("article");
    expect(
      (meta.openGraph as { publishedTime?: string }).publishedTime,
    ).toBe("2026-11-01");
    expect(
      (meta.openGraph as { modifiedTime?: string }).modifiedTime,
    ).toBe("2026-11-20");
  });

  it("renders the branded title inside the OG/Twitter card text", () => {
    expect(meta.openGraph?.title).toBe("Choosing a POS system | Compass Digital");
    expect(meta.twitter?.title).toBe("Choosing a POS system | Compass Digital");
  });

  it("passes the label to the OG image", () => {
    const img = (meta.openGraph?.images as { url: string }[])[0]!;
    expect(img.url).toContain("label=Insight");
  });
});
