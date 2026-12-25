import { SITE_NAME, SITE_URL, absoluteUrl } from "./metadata";
import type { Crumb } from "./breadcrumbs";

/**
 * JSON-LD (schema.org) builders for the site (COMDIGIT-157.2).
 *
 * Every value here is a real, confirmed fact from docs/content/facts.md or a
 * published content entry — never an invented rating, review or number
 * (CLAUDE.md hard rule). Testimonials are deliberately NOT emitted as Review /
 * AggregateRating. The Organization has no public street address
 * (facts.md: "Worldwide, remotely"), so we use Organization, not LocalBusiness.
 *
 * Builders are pure and return plain objects so they can be unit-tested and
 * serialised by the <JsonLd> component. Stable @id values let the graph link
 * nodes (WebSite → publisher → Organization, Article → isPartOf → WebSite).
 */

/** Stable @id anchors so nodes can reference each other across pages. */
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

type JsonLdObject = Record<string, unknown>;

/** Organization — the publisher of the whole site. Facts from facts.md. */
export function organizationLd(): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: SITE_NAME,
    legalName: "Compass Digital (Pvt) Ltd",
    url: `${SITE_URL}/`,
    logo: absoluteUrl("/apple-icon.png"),
    image: absoluteUrl("/apple-icon.png"),
    description:
      "Websites, SEO, POS systems, apps and custom software, built and supported by one team.",
    email: "info@compassdigital.space",
    telephone: "+94763651998",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Colombo",
      addressCountry: "LK",
    },
    areaServed: "Worldwide",
    sameAs: ["https://www.linkedin.com/company/compassdigital"],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: "+94763651998",
      email: "info@compassdigital.space",
      areaServed: "Worldwide",
      availableLanguage: "English",
    },
  };
}

/** WebSite node, published by the Organization. */
export function websiteLd(): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    inLanguage: "en",
    publisher: { "@id": ORGANIZATION_ID },
  };
}

/** BreadcrumbList from a trail of crumbs (see breadcrumbTrail). */
export function breadcrumbListLd(trail: Crumb[]): JsonLdObject | null {
  if (trail.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: crumb.url,
    })),
  };
}

export type ServiceLdInput = {
  /** Service name, e.g. "SEO Services". */
  name: string;
  /** Plain description (the page's meta description is fine). */
  description: string;
  /** Canonical path of the service page, e.g. "/services/seo/". */
  path: string;
};

/** Service offered by the Organization, used on each service page. */
export function serviceLd({
  name,
  description,
  path,
}: ServiceLdInput): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: absoluteUrl(path),
    serviceType: name,
    provider: { "@id": ORGANIZATION_ID },
    areaServed: "Worldwide",
  };
}

export type ArticleLdInput = {
  headline: string;
  description: string;
  /** Canonical path, e.g. "/insights/website-cost-sri-lanka/". */
  path: string;
  /** ISO date (YYYY-MM-DD). */
  publishedAt: string;
  /** ISO date; falls back to publishedAt when absent. */
  updatedAt?: string;
  /** Absolute or site-relative hero image URL, when the entry has one. */
  image?: string | null;
};

/**
 * Article for an insight or case study. Author and publisher are the
 * Organization (facts.md names no individual authors publicly). Dates come
 * from the content entry.
 */
export function articleLd({
  headline,
  description,
  path,
  publishedAt,
  updatedAt,
  image,
}: ArticleLdInput): JsonLdObject {
  const url = absoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    url,
    mainEntityOfPage: url,
    datePublished: publishedAt,
    dateModified: updatedAt ?? publishedAt,
    ...(image
      ? { image: image.startsWith("http") ? image : absoluteUrl(image) }
      : {}),
    author: { "@id": ORGANIZATION_ID },
    publisher: { "@id": ORGANIZATION_ID },
    isPartOf: { "@id": WEBSITE_ID },
  };
}

export type FaqItem = { q: string; a: string };

/** FAQPage — only for pages that show real question/answer pairs. */
export function faqPageLd(items: readonly FaqItem[]): JsonLdObject | null {
  if (items.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}
