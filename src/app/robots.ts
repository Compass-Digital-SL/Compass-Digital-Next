import type { MetadataRoute } from "next";

/**
 * robots.txt. For now it exists mainly to keep the private content editor out of
 * search engines (COMDIGIT-161.3): the /keystatic editor and its API are
 * disallowed, alongside the X-Robots-Tag header and page `noindex` metadata.
 *
 * The full robots policy (host, sitemap reference, any other rules) is finalised
 * in the technical-SEO work (COMDIGIT-157); extend this then.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/keystatic", "/api/keystatic"],
    },
  };
}
