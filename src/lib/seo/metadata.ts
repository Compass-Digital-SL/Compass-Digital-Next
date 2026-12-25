import type { Metadata } from "next";

/**
 * One metadata helper for every page (COMDIGIT-157.1).
 *
 * `pageMetadata` builds a consistent `Metadata` object: title, description,
 * canonical URL, Open Graph and Twitter cards, and a branded Open Graph image
 * (drawn per-page by `src/app/og/route.tsx`). The root layout sets
 * `metadataBase` and the title template, so canonical / OG URLs here can stay
 * relative and resolve against the real site URL.
 *
 * Titles: a curated page title that already carries the brand (e.g.
 * "SEO Services — Get Found on Google | Compass Digital") is passed with
 * `brandInTitle: true` and used verbatim. A bare title (an insight or case
 * study) is passed without the flag and the layout template appends
 * " | Compass Digital".
 */

export const SITE_NAME = "Compass Digital";

/**
 * Canonical origin of the site, with any trailing slash removed. Mirrors the
 * `metadataBase` in the root layout: CI / local builds can point it at the
 * local server via NEXT_PUBLIC_SITE_URL; production falls back to the real
 * domain. Used by the sitemap and JSON-LD, which need absolute URLs.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://compassdigital.space"
).replace(/\/+$/u, "");

/** Resolve a site-relative path (e.g. "/services/seo/") to an absolute URL. */
export function absoluteUrl(path: string): string {
  return new URL(path, `${SITE_URL}/`).toString();
}

export const TITLE_TEMPLATE = `%s | ${SITE_NAME}`;

export const DEFAULT_TITLE =
  "Compass Digital — Websites, SEO, POS & Software, One Team";

export const DEFAULT_DESCRIPTION =
  "Websites, SEO, POS systems, apps and custom software, built and supported by one team. Fixed quotes, no lock-in, and a free 30-minute call to start.";

/** Remove a trailing " | Compass Digital" so the OG card shows a clean title. */
export function stripBrand(title: string): string {
  return title.replace(/\s*\|\s*Compass Digital\s*$/u, "").trim();
}

/** Path to the branded OG image for a title (+ optional small label). */
export function ogImagePath(title: string, label?: string): string {
  const params = new URLSearchParams({ title });
  if (label) params.set("label", label);
  return `/og?${params.toString()}`;
}

export type PageMetadataInput = {
  /** The page title. Include the brand and set `brandInTitle` to use verbatim. */
  title: string;
  /** Meta description (also the OG/Twitter description). */
  description: string;
  /** Canonical path with trailing slash, e.g. "/services/seo/". */
  path: string;
  /** True when `title` already ends with the brand; then it is used as-is. */
  brandInTitle?: boolean;
  /** OG type — "article" for insights and case studies, else "website". */
  type?: "website" | "article";
  /** Article published date (ISO), only used when `type` is "article". */
  publishedTime?: string;
  /** Article modified date (ISO), only used when `type` is "article". */
  modifiedTime?: string;
  /** Small label drawn on the OG card, e.g. "Insight" or "Case study". */
  ogLabel?: string;
};

export function pageMetadata({
  title,
  description,
  path,
  brandInTitle = false,
  type = "website",
  publishedTime,
  modifiedTime,
  ogLabel,
}: PageMetadataInput): Metadata {
  const renderedTitle = brandInTitle ? title : `${title} | ${SITE_NAME}`;
  const cardTitle = stripBrand(title);
  const image = ogImagePath(cardTitle, ogLabel);

  const common = {
    url: path,
    siteName: SITE_NAME,
    locale: "en_US",
    title: renderedTitle,
    description,
    images: [{ url: image, width: 1200, height: 630, alt: cardTitle }],
  };
  const openGraph: NonNullable<Metadata["openGraph"]> =
    type === "article"
      ? {
          type: "article",
          ...common,
          ...(publishedTime ? { publishedTime } : {}),
          ...(modifiedTime ? { modifiedTime } : {}),
        }
      : { type: "website", ...common };

  return {
    title: brandInTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph,
    twitter: {
      card: "summary_large_image",
      title: renderedTitle,
      description,
      images: [{ url: image, alt: cardTitle }],
    },
  };
}
