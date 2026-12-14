# Technical SEO baseline: https://compassdigital.space, 2026-12-14

Read-only checks with curl/Python. No Core Web Vitals field data (needs PageSpeed/CrUX/GSC access: SKIPPED).

## Crawlability
- `robots.txt`: `User-agent: *`; Disallow `/wp-admin/` (admin-ajax allowed), `/get-a-quote/`, `/thank-you/`, `/?s=`, `/search/`. Sitemap: `https://compassdigital.space/wp-sitemap.xml`. No AI-bot-specific rules.
- `/sitemap.xml` 301-redirects to `/wp-sitemap.xml` (index of 6 child sitemaps, 33 URLs, no lastmod). `/sitemap_index.xml` is 404.
- ISSUE: `/get-a-quote/` is in the sitemap but Disallowed in robots.txt (conflict).
- ISSUE: SearchAction in WebSite schema points to `/?s=` which robots.txt blocks.

## Indexability
- All 33 sitemap URLs: HTTP 200, self-referencing canonical, no noindex. `/thank-you/` noindex,nofollow (good). 404 URLs return real 404 + noindex.
- 5 thin archive pages (about 310 words) indexable (see audit).
- Pages with empty or generic meta description: `/privacy/`, `/terms/`, `/cookie-policy/`, 2 taxonomy pages.

## URLs and redirects
- http to https: single 301. Non-slash to slash: 301. `www` host does not resolve (no DNS record), so no www redirect exists.
- `?author=1` 301 to home (author enumeration blocked); `/wp-json/wp/v2/users` 404; `xmlrpc.php` 403. Good hardening, nothing to carry over.

## Security / headers (home)
HSTS 1 year includeSubDomains (no preload), X-Content-Type-Options, X-Frame-Options SAMEORIGIN, Referrer-Policy, Permissions-Policy, COOP same-origin. CSP is **report-only** (reports to `/wp-json/compass/v1/csp-report`, a WordPress endpoint that disappears on migration; replace in Next.js). No CSP enforcement yet.

## Performance (lab-free observations only)
- Home HTML about 98 KB uncompressed (97 KB measured), 11 script tags (mostly inline JSON-LD/bootstrap), 2 external JS files (consent.js, main.js 5.3 KB br), 1 external CSS 16.3 KB br loaded async via preload+onload, inline `@font-face`, 2 preloaded variable fonts. Hero logo is `fetchpriority=high`. Images are WebP with dimensions, lazy-loaded.
- Cache: `x-litespeed-cache: hit`. No Cache-Control/Expires header seen on HTML.
- Measured HTML fetch 1.6 to 2.7 s per page, 4.0 s and 6.7 s on two archive pages (single sample from one location; indicative only, not a CWV measure). Taxonomy pages `/insights/service/...` (6.7 s) and `/insights/category/pos-payments/` (4.0 s) were slowest, probably cache misses.
- No analytics tags in HTML (no GTM/GA/FB pixel loaded before consent); CSP allows GTM/GA/Facebook so tags may load after consent.
- Favicon: `/favicon.ico` is 404 at root, but `<link rel=icon>` points to theme path (fine); crawlers that request root favicon get 404. Add a root `/favicon.ico` in Next.js.

## Rendering
Fully server-rendered HTML (WordPress); content is in the initial HTML. No JS rendering risk. Next.js must keep this (Server Components / static).

## Structured data
See `2026-12-14-schema.md`.

## Mobile
Viewport meta present. Not rendered or screenshot-tested in this pass (no Playwright run); mobile CWV: SKIPPED.

## URL inventory (33, for the redirect map)
/, /services/, /industries/, /work/, /about/, /insights/, /contact/, /get-a-quote/, /privacy/, /terms/, /cookie-policy/, /process/, /faq/
/services/{website-design-and-development,seo,pos-systems,mobile-app-development,ecommerce-websites,custom-software}/
/industries/{retail-shops,restaurants-and-cafes,travel-and-tourism,ecommerce-brands,corporates-and-smes}/
/work/ceylonprive-travels/
/insights/{website-cost-sri-lanka,get-found-on-google-sri-lanka,choosing-a-pos-system-sri-lanka}/
/insights/category/{websites,seo,pos-payments}/, /insights/industry/travel-and-tourism/, /insights/service/website-design-and-development/
Also live: /feed/, /thank-you/ (noindex).

## Skipped
CrUX / PageSpeed field data, GSC coverage and crawl stats, server logs, mobile render test, JS-disabled render test.
