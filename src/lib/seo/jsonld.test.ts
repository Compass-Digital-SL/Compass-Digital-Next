import { describe, it, expect } from "vitest";
import {
  organizationLd,
  websiteLd,
  breadcrumbListLd,
  serviceLd,
  articleLd,
  faqPageLd,
  ORGANIZATION_ID,
  WEBSITE_ID,
} from "./jsonld";

/** Recursively collect every object @type in a JSON-LD node. */
function types(node: unknown): string[] {
  const found: string[] = [];
  const walk = (value: unknown) => {
    if (Array.isArray(value)) {
      value.forEach(walk);
    } else if (value && typeof value === "object") {
      const type = (value as Record<string, unknown>)["@type"];
      if (typeof type === "string") found.push(type);
      Object.values(value as Record<string, unknown>).forEach(walk);
    }
  };
  walk(node);
  return found;
}

describe("organizationLd", () => {
  it("is an Organization with the confirmed facts and no invented ratings", () => {
    const org = organizationLd();
    expect(org["@type"]).toBe("Organization");
    expect(org["@id"]).toBe(ORGANIZATION_ID);
    expect(org.name).toBe("Compass Digital");
    expect(org.email).toBe("info@compassdigital.space");
    expect(org.telephone).toBe("+94763651998");
    expect(org.sameAs).toContain(
      "https://www.linkedin.com/company/compassdigital",
    );
    // CLAUDE.md hard rule: never invent reviews / ratings.
    expect(org).not.toHaveProperty("aggregateRating");
    expect(org).not.toHaveProperty("review");
  });

  it("does not claim LocalBusiness (no public street address)", () => {
    expect(types(organizationLd())).not.toContain("LocalBusiness");
  });
});

describe("websiteLd", () => {
  it("references the Organization as publisher", () => {
    const site = websiteLd();
    expect(site["@type"]).toBe("WebSite");
    expect(site["@id"]).toBe(WEBSITE_ID);
    expect(site.publisher).toEqual({ "@id": ORGANIZATION_ID });
  });
});

describe("breadcrumbListLd", () => {
  it("returns null for an empty trail (home page)", () => {
    expect(breadcrumbListLd([])).toBeNull();
  });

  it("numbers list items from 1", () => {
    const ld = breadcrumbListLd([
      { name: "Home", url: "https://compassdigital.space/" },
      { name: "Services", url: "https://compassdigital.space/services/" },
    ]);
    expect(ld?.["@type"]).toBe("BreadcrumbList");
    expect(ld?.itemListElement).toEqual([
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://compassdigital.space/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Services",
        item: "https://compassdigital.space/services/",
      },
    ]);
  });
});

describe("serviceLd", () => {
  it("is a Service provided by the Organization", () => {
    const svc = serviceLd({
      name: "SEO Services",
      description: "Honest, measurable SEO.",
      path: "/services/seo/",
    });
    expect(svc["@type"]).toBe("Service");
    expect(svc.name).toBe("SEO Services");
    expect(svc.url).toBe("https://compassdigital.space/services/seo/");
    expect(svc.provider).toEqual({ "@id": ORGANIZATION_ID });
  });
});

describe("articleLd", () => {
  it("falls back dateModified to datePublished and absolutises the image", () => {
    const article = articleLd({
      headline: "How much does a website cost?",
      description: "A plain answer.",
      path: "/insights/website-cost/",
      publishedAt: "2026-11-01",
      image: "/images/work/kaolin.webp",
    });
    expect(article["@type"]).toBe("Article");
    expect(article.datePublished).toBe("2026-11-01");
    expect(article.dateModified).toBe("2026-11-01");
    expect(article.image).toBe(
      "https://compassdigital.space/images/work/kaolin.webp",
    );
    expect(article.author).toEqual({ "@id": ORGANIZATION_ID });
  });

  it("uses updatedAt when present and omits image when absent", () => {
    const article = articleLd({
      headline: "Title",
      description: "Desc",
      path: "/insights/x/",
      publishedAt: "2026-01-01",
      updatedAt: "2026-02-02",
    });
    expect(article.dateModified).toBe("2026-02-02");
    expect(article).not.toHaveProperty("image");
  });
});

describe("faqPageLd", () => {
  it("returns null with no items", () => {
    expect(faqPageLd([])).toBeNull();
  });

  it("maps questions to Question/Answer nodes", () => {
    const ld = faqPageLd([{ q: "Do I own it?", a: "Yes, 100%." }]);
    expect(ld?.["@type"]).toBe("FAQPage");
    expect(ld?.mainEntity).toEqual([
      {
        "@type": "Question",
        name: "Do I own it?",
        acceptedAnswer: { "@type": "Answer", text: "Yes, 100%." },
      },
    ]);
  });
});
