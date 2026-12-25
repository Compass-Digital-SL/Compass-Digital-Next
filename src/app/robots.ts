import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo/metadata";

/**
 * robots.txt (COMDIGIT-157.2).
 *
 * Production: allow the public site, keep the private content editor
 * (/keystatic), its API, the draft-preview route, the component styleguide and
 * the reserved /admin path out of search engines, and point crawlers at the
 * sitemap.
 *
 * Preview deployments (NEXT_PUBLIC_VERCEL_ENV === "preview"): disallow
 * everything, so an in-progress deploy is never indexed. Pages also carry a
 * noindex header/meta, but this is the first and cheapest guard.
 */

const PRIVATE_PATHS = ["/keystatic", "/api/", "/admin", "/styleguide"] as const;

export default function robots(): MetadataRoute.Robots {
  const isPreview = process.env.NEXT_PUBLIC_VERCEL_ENV === "preview";

  if (isPreview) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [...PRIVATE_PATHS],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
