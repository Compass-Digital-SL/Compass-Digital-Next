import type { NextConfig } from "next";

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
 * really loads from it; 161.3 adds the content-editor allowances for /admin.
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

/** Headers sent on every response. */
const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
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

/**
 * The content admin (built in COMDIGIT-161) lives at /admin. It is a private,
 * logged-in area: never indexed, and signed-in pages must not be cached by the
 * browser or any shared cache. These headers are safe before the route exists.
 */
const privateAdminHeaders = [
  { key: "X-Robots-Tag", value: "noindex, nofollow" },
  { key: "Cache-Control", value: "no-store, max-age=0, must-revalidate" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  cacheComponents: true,
  partialPrefetching: true,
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
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/admin", headers: privateAdminHeaders },
      { source: "/admin/:path*", headers: privateAdminHeaders },
    ];
  },
};

export default nextConfig;
