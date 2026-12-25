import type { NextConfig } from "next";
import { siteRedirects, siteRewrites } from "./src/lib/seo/redirects";

/**
 * Content-Security-Policy.
 *
 * Static by design: we do NOT use a per-request nonce, because a nonce forces
 * every page into dynamic rendering and breaks our static/prerender speed
 * budgets (see docs/perf/README.md). Instead we ship one strict policy that is
 * identical for every response, so pages stay statically cacheable.
 *
 * `'unsafe-inline'` on script-src/style-src is the one concession: Next.js App
 * Router emits small inline bootstrap/RSC-payload scripts whose content differs
 * per page, so neither a fixed hash nor 'self' alone can allow them without a
 * nonce. Everything else is locked to 'self'. The trade-off, and how to tighten
 * it, is written up in docs/security.md. Only add an origin here if the site
 * really loads from it. The content editor at /keystatic gets its own, slightly
 * looser policy below (adminContentSecurityPolicy) so these public rules stay
 * strict.
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "manifest-src 'self'",
  "media-src 'self'",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "frame-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self'",
  "upgrade-insecure-requests",
].join("; ");

/**
 * CSP for the content editor at /keystatic only. Keystatic runs in GitHub mode
 * in production: the editor's browser talks directly to the GitHub API and loads
 * avatars/images from GitHub, so those exact origins are allowed here and here
 * only. Everything else stays locked to 'self', matching the public policy.
 * Rationale is recorded in docs/security.md.
 */
const adminContentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "img-src 'self' data: blob: https://avatars.githubusercontent.com https://raw.githubusercontent.com",
  "font-src 'self' https://fonts.gstatic.com",
  "connect-src 'self' https://api.github.com https://github.com",
  "manifest-src 'self'",
  "media-src 'self'",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "frame-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self' https://github.com",
  "upgrade-insecure-requests",
].join("; ");

const permissionsPolicy = [
  "accelerometer=()",
  "autoplay=()",
  "camera=()",
  "display-capture=()",
  "encrypted-media=()",
  "fullscreen=(self)",
  "geolocation=()",
  "gyroscope=()",
  "magnetometer=()",
  "microphone=()",
  "midi=()",
  "payment=()",
  "usb=()",
  "browsing-topics=()",
  "interest-cohort=()",
].join(", ");

/** Security headers that are identical for public pages and the admin. */
const baseSecurityHeaders = [
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: permissionsPolicy },
  { key: "X-DNS-Prefetch-Control", value: "off" },
];

/** Headers sent on every public response. */
const publicSecurityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  ...baseSecurityHeaders,
];

/**
 * Headers for the content editor at /keystatic (COMDIGIT-161). It is a private,
 * logged-in area: its own slightly looser CSP (GitHub origins), never indexed,
 * and never cached by the browser or any shared cache.
 */
const adminSecurityHeaders = [
  { key: "Content-Security-Policy", value: adminContentSecurityPolicy },
  ...baseSecurityHeaders,
  { key: "X-Robots-Tag", value: "noindex, nofollow" },
  { key: "Cache-Control", value: "no-store, max-age=0, must-revalidate" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  cacheComponents: true,
  partialPrefetching: true,
  // Every page URL ends in "/", as on the old site. The redirect that adds a
  // missing slash is ours (src/lib/seo/redirects.ts), so old URLs move in one hop.
  trailingSlash: true,
  skipTrailingSlashRedirect: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return siteRedirects();
  },
  async rewrites() {
    return { beforeFiles: siteRewrites(), afterFiles: [], fallback: [] };
  },
  async headers() {
    return [
      // Public strict policy on everything except the content editor and its API.
      {
        source: "/((?!keystatic|api/keystatic).*)",
        headers: publicSecurityHeaders,
      },
      // Content editor: its own CSP + noindex + no-store.
      { source: "/keystatic", headers: adminSecurityHeaders },
      { source: "/keystatic/:path*", headers: adminSecurityHeaders },
      { source: "/api/keystatic/:path*", headers: adminSecurityHeaders },
    ];
  },
};

export default nextConfig;
