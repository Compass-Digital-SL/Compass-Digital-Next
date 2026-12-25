import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import type { Redirect, Rewrite } from "next/dist/lib/load-custom-routes";
import oldUrls from "../../../docs/seo/redirects.json";

/**
 * URL rules for the move from WordPress (COMDIGIT-157.3), used by
 * next.config.ts. How to add a redirect: docs/seo/README.md.
 *
 * Everything answers in one hop. Next lets every source match an optional
 * trailing slash, so sources are written without one and cover both styles.
 * They run before the general "add a trailing slash" rule, so an old URL never
 * bounces through a second redirect.
 *
 * 301, not Next's default 308: it is what the old site's links and every
 * crawler expect. Next can't send a 410 from `redirects()`, so gone URLs are
 * rewritten to the /gone route handler, which answers 410.
 */

const moved = (source: string, destination: string): Redirect => ({
  source,
  destination,
  statusCode: 301,
});

/** WordPress URL shapes we can't list one by one. Exact rows run first. */
const WORDPRESS_PATTERNS: Redirect[] = [
  // Archives and paging: no equivalent page, so the closest real hub.
  moved("/insights/category/:path+", "/insights/"),
  moved("/insights/tag/:path+", "/insights/"),
  moved("/insights/page/:path+", "/insights/"),
  moved("/insights/industry/:path+", "/industries/"),
  moved("/insights/service/:path+", "/services/"),
  moved("/category/:path+", "/insights/"),
  moved("/tag/:path+", "/insights/"),
  moved("/author/:path+", "/insights/"),
  // Feeds: /feed/rss2/, /feed/atom/ and per-post comment feeds.
  moved("/feed/:path+", "/insights/"),
  moved("/insights/feed", "/insights/"),
  moved("/insights/:slug/feed", "/insights/"),
  // Short links. Post IDs mean nothing here, so they go to the articles hub.
  ...["p", "cat"].map((key) => ({
    ...moved("/", "/insights/"),
    has: [{ type: "query" as const, key, value: "\\d+" }],
  })),
  moved("/index.php", "/"),
  moved("/wp-sitemap.xml", "/sitemap.xml"),
  moved("/wp-sitemap-:rest.xml", "/sitemap.xml"),
];

/** Old URLs with nothing to replace them (owner decision for the login URLs). */
const GONE = [
  "/wp-admin/:path*",
  "/wp-login.php",
  "/search/:path*",
  "/comments/feed",
];

/**
 * Every page URL ends in "/" (docs/seo/README.md). This replaces Next's own
 * 308 rule (`skipTrailingSlashRedirect`) and leaves alone files, the API, the
 * editor, the share-image route and the gone URLs, which must not hop.
 */
const NO_SLASH_ADDED =
  "(?:api|keystatic|\\.well-known|wp-admin|search)(?:/|$)|(?:og|gone|comments/feed)$";

// `(?!.*/$)` stops a loop: Next lets every custom source match a trailing slash.
const addTrailingSlash = moved(
  `/:path((?!.*/$)(?!${NO_SLASH_ADDED})(?:[^/]+/)*[^/.]+)`,
  "/:path/",
);

export function siteRedirects(): Redirect[] {
  return [
    ...oldUrls.map((r) => moved(r.source.replace(/\/$/u, ""), r.destination)),
    ...WORDPRESS_PATTERNS,
    addTrailingSlash,
  ];
}

/** Slugs that have a page (drafts included, so editor preview still works). */
export function pageSlugs(
  collection: "insights" | "work",
  root = path.join(process.cwd(), "src/content"),
): string[] {
  const dir = path.join(root, collection);
  return (
    readdirSync(dir)
      .filter((file) => file.endsWith(".mdoc"))
      // Demo sites link out from /work and have no page of their own (154.7).
      .filter(
        (file) =>
          collection === "insights" ||
          /^isClientWork:\s*true\s*$/mu.test(
            readFileSync(path.join(dir, file), "utf8"),
          ),
      )
      .map((file) => file.replace(/\.mdoc$/u, ""))
  );
}

/**
 * Send slugs with no page to a path that doesn't exist, for a true 404. Without
 * this, Cache Components streams the page shell first and an unknown slug
 * answers 200 on its first visit (a soft 404).
 */
function unknownSlug(collection: "insights" | "work"): Rewrite {
  const known = pageSlugs(collection).join("|");
  return {
    source: `/${collection}/:slug((?!(?:${known})/?$)[^/]+)`,
    destination: "/page-not-found/",
  };
}

export function siteRewrites(): Rewrite[] {
  return [
    ...GONE.map((source) => ({ source, destination: "/gone/" })),
    // Production only: in dev the editor can add entries after startup.
    ...(process.env.NODE_ENV === "production"
      ? [unknownSlug("insights"), unknownSlug("work")]
      : []),
  ];
}
