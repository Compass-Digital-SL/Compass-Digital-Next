/**
 * Which routes may load analytics.
 *
 * Analytics (Vercel Web Analytics + Speed Insights) and the click-tracking
 * listener run on the public marketing pages only. They must never run on the
 * content editor or the component styleguide:
 *
 * - `/keystatic` — the private, logged-in content editor (COMDIGIT-161). It
 *   already sits outside the `(site)` route group, so it never mounts the
 *   analytics component; it is listed here too as defence in depth.
 * - `/admin` — reserved for a future admin route; excluded ahead of time.
 * - `/styleguide` — an internal component gallery, not a visitor page.
 *
 * Pure and dependency-free so it can be unit-tested and imported from either a
 * Server or a Client Component.
 */
const EXCLUDED_PREFIXES = ["/keystatic", "/admin", "/styleguide"] as const;

/** True when the given pathname is a public page (not editor/admin/styleguide). */
export function shouldLoadAnalytics(pathname: string): boolean {
  return !EXCLUDED_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

/**
 * Whether analytics should actually run: a public page **and** a real Vercel
 * deployment.
 *
 * Vercel sets `NEXT_PUBLIC_VERCEL_ENV` ("production" | "preview" | "development")
 * on every deploy; it is unset for a plain local `next start` and in CI. The
 * `/_vercel/*` analytics scripts and beacons only exist on Vercel, so loading
 * them anywhere else just 404s and logs a console/MIME error. Gating on this env
 * keeps local runs and CI clean, and switches analytics on automatically once
 * the site is deployed (COMDIGIT-153.4).
 */
export function analyticsEnabled(
  pathname: string,
  vercelEnv: string | undefined = process.env.NEXT_PUBLIC_VERCEL_ENV,
): boolean {
  return Boolean(vercelEnv) && shouldLoadAnalytics(pathname);
}
