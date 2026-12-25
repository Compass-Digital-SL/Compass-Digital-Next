import type { MetadataRoute } from "next";
import { getInsights, getWork } from "@/lib/content";
import { absoluteUrl } from "@/lib/seo/metadata";

/**
 * XML sitemap (COMDIGIT-157.2).
 *
 * Lists every public, indexable page: the fixed code pages below, plus every
 * published insight and client case study from the content store. Drafts are
 * dropped by the loaders, so they never appear; demo sites have no page of
 * their own, so they are left out. The private editor (/keystatic), the
 * component styleguide and error/confirmation pages (/thank-you) are excluded.
 *
 * URLs carry a trailing slash to match the canonical URLs emitted by the
 * metadata helper (COMDIGIT-157.1) and the new_url column of
 * docs/seo/url-map.csv. The trailing-slash serving policy itself is set in
 * 157.3.
 *
 * Statically generated at build time: it has no dynamic input (the loaders read
 * files), so under Cache Components it pre-renders. Pages with no per-entry date
 * use the build time. (No `export const dynamic` — that config is incompatible
 * with nextConfig.cacheComponents.)
 */

const BUILD_TIME = new Date();

/** Fixed, hand-maintained public pages (those that exist as code routes). */
const STATIC_PATHS: readonly string[] = [
  "/",
  "/services/",
  "/services/website-design-and-development/",
  "/services/seo/",
  "/services/pos-systems/",
  "/services/mobile-app-development/",
  "/services/ecommerce-websites/",
  "/services/custom-software/",
  "/industries/",
  "/industries/retail-shops/",
  "/industries/restaurants-and-cafes/",
  "/industries/travel-and-tourism/",
  "/industries/ecommerce-brands/",
  "/industries/corporates-and-smes/",
  "/work/",
  "/about/",
  "/process/",
  "/faq/",
  "/insights/",
  "/contact/",
  "/get-a-quote/",
];

/** An ISO calendar date ("YYYY-MM-DD") as a Date. */
function toDate(iso: string): Date {
  return new Date(`${iso}T00:00:00.000Z`);
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [insights, work] = await Promise.all([getInsights(), getWork()]);

  const staticEntries: MetadataRoute.Sitemap = STATIC_PATHS.map((path) => ({
    url: absoluteUrl(path),
    lastModified: BUILD_TIME,
  }));

  const insightEntries: MetadataRoute.Sitemap = insights.map((entry) => ({
    url: absoluteUrl(`/insights/${entry.slug}/`),
    lastModified: toDate(entry.updatedAt ?? entry.publishedAt),
  }));

  // Only real client work has a /work/<slug>/ page; demo sites link out from
  // the /work index and show "not found" there (see work/[slug]/page.tsx).
  const workEntries: MetadataRoute.Sitemap = work
    .filter((entry) => entry.isClientWork)
    .map((entry) => ({
      url: absoluteUrl(`/work/${entry.slug}/`),
      lastModified: toDate(entry.updatedAt ?? entry.publishedAt),
    }));

  return [...staticEntries, ...insightEntries, ...workEntries];
}
