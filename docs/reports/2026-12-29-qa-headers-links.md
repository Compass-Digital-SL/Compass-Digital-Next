# Pre-launch QA: headers, secrets, links (2026-12-29)

Target: existing production build at http://localhost:3000 (started with LEADS_E2E=1). Viewport 390x844. No code or git changes.

## Failures

1. **Legal pages are 404 but linked from every page.** /privacy/, /terms/, /cookie-policy/ all return 404. Links: src/config/navigation.ts:60-62 (footer) and src/components/ContactForm/ContactForm.tsx:296 (form consent line, "privacy policy"). The form collects personal data. These were indexed URLs on the old site (docs/seo/url-map.csv marks them "keep").
2. **Old URLs marked "keep" that now 404** (url-map.csv): /privacy/, /terms/, /cookie-policy/, /thank-you/, /work/ceylonprive-travels/, /insights/website-cost-sri-lanka/, /insights/get-found-on-google-sri-lanka/, /insights/choosing-a-pos-system-sri-lanka/. The last four are drafts (correctly hidden); each needs publishing or a redirect.
3. **/insights/ is in the sitemap and main menu but empty** ("No articles yet"), because all three articles are drafts.

## Lower priority
- /styleguide/ is public in production (200, internal design reference). It is noindex, disallowed in robots.txt, not linked, not in the sitemap. Decide whether to leave it public.
- A submit under 2.5 s after load returns the "Thank you" success and sends nothing (src/components/ContactForm/action.ts:66-73, MIN_FILL_MS at :33). Intended anti-bot, but a very fast autofill user would lose an enquiry silently. An empty submit under 2.5 s shows success for the same reason.
- LEADS_E2E=1 must never be set on Vercel: enquiries would go only to an in-memory store (action.ts:115-122) and /api/test/last-lead would return lead data by name. Nothing in the env schema blocks it.
- /og?title=... draws any text on a Compass-branded image (src/app/og/route.ts:42-43). Possible brand spoofing.
- Untracked file src/content/insights/e2e-seed-insight.mdoc (dated today, draft, 404, written by the admin e2e seed, e2e-admin/seed.setup.ts:13). Not made by this audit. Do not commit it.
- /contact/ and /get-a-quote/ have WhatsApp links whose link text is only the phone number, the same text as the call link.

## 1. Security headers
/, /services/seo/, /contact/ (identical): CSP (default-src 'self', object-src 'none', frame-src 'none', frame-ancestors 'none', form-action 'self', upgrade-insecure-requests), HSTS max-age=63072000; includeSubDomains; preload, X-Content-Type-Options nosniff, X-Frame-Options DENY, Referrer-Policy strict-origin-when-cross-origin, Permissions-Policy (15 features), X-DNS-Prefetch-Control off. No X-Powered-By.
/keystatic: same set with its own CSP (adds GitHub and Google Fonts origins), plus X-Robots-Tag noindex, nofollow and Cache-Control no-store.

Gaps (none blocking): script-src/style-src keep 'unsafe-inline' (documented trade-off in next.config.ts and docs/security.md); no Cross-Origin-Opener-Policy; no CSP reporting. HSTS "preload" + includeSubDomains: confirm every subdomain serves HTTPS before submitting to the preload list.

| Path | Result |
|---|---|
| /keystatic | 200; signed-out sees only "Log in with GitHub"; noindex header and meta; disallowed; not in sitemap; not linked |
| /keystatic/collection/work | 200 shell, renders "Not found" signed out |
| /api/keystatic/github/login | 503 locally (no GitHub secrets); noindex |
| /styleguide/ | 200, see above |
| /api/test/last-lead | 404 without ?name. Closed when unset: src/app/api/test/last-lead/route.ts:17-19 |
| /api/preview, ?secret=x | 404. Disabled with no secret: src/app/api/preview/route.ts:46-49; wrong secret 404: :55-59 |
| /api/preview?disable | 307 to /, clears the cookie, no secret needed (by design, harmless) |

## 2. Client bundle secrets (.next/static, 39 files)
No key patterns (re_, sk_, ghp_, gho_, AIza, AKIA, PEM, hex near secret/token), no sourceMappingURL, no .map files.
Hits, all benign, in .next/static/chunks/0_4sabvlh473e.js: env variable NAMES KEYSTATIC_GITHUB_CLIENT_ID / _CLIENT_SECRET / KEYSTATIC_SECRET (Keystatic setup-screen text, no values); "localhost" 2 matches for the URL pattern (library URL parsing).

## 3. Links
- Crawl: 24 URLs visited (21 sitemap URLs, all 200, plus the 3 legal 404s). 873 internal link instances, 24 unique targets, 3 broken (failure 1). 33 distinct anchor checks, all resolve. No internal link redirects. The console 404s during the crawl are from these same legal links (assumed: prefetch).
- Redirects: docs/seo/redirects.json (6 rows) plus patterns in src/lib/seo/redirects.ts: 41 cases, with and without slash, all one hop 301 to 200. url-map.csv: 53 old URLs (45 keep, 6 x 301, 2 x 410); all 301 and 410 rows correct; 8 "keep" rows 404 (failure 2).
- 410 as intended: /wp-admin/, /wp-admin, /wp-login.php, /search/foo/, /comments/feed/.
- External: 63 distinct http(s) URLs ignoring query strings. 1 answered 200 (compass-social-commerce.vercel.app). 62 **not checkable here** (proxy refused the connection): wa.me, facebook.com, instagram.com, linkedin.com and the other demo sites on vercel.app. None confirmed broken. Full list at the end.

## 4. Contact actions, 404, forms
- wa.me/94763651998, tel:+94763651998, mailto:info@compassdigital.space: exact number and address everywhere (WhatsApp hrefs add a ?text= prefill naming the page). All visible, uncovered, at least 44 px high (min width 82 px). Footer on all pages; hero/body WhatsApp button per page; contact and quote pages add call and email. The mobile menu has "Talk to us" but no direct contact links.
- 404: /no-such-page/ returns 404, h1 "We can't find that page", "Back to home" button (48 px) plus header and footer home links.
- /contact/ and /get-a-quote/: all fields labelled; name, organization, tel (inputmode tel), email autocomplete set; controls 56 px, button 48 px, checkbox 24 px. Empty submit after 8 s: six field errors (name, business, phone, service, message, consent), focus moves to name. No complete enquiry was submitted.

## 5. Published content
- 5 draft entries: 3 insights, work/ceylonprive-travels, testimonials/buddhima-pallawala. None in the sitemap; the draft pages return 404; the testimonial name does not appear on /, /about/, /work/ or /insights/. No lorem, TODO or NEEDS FACT on those four pages (other pages not text-scanned).
- /work/ mentions CeylonPrive Travels in text; it has no link to the draft page.

## Not checkable here
External URLs above; signed-in Keystatic; /api/preview with a real secret; Vercel-level headers, HTTPS redirect and preview-deployment robots rules; real email/sheet delivery.

## External URLs
- https://acyncravers-lk.vercel.app/ (not checkable here)
- https://apex-auto-automotive.vercel.app/ (not checkable here)
- https://ceylon-trails-tourism.vercel.app/ (not checkable here)
- https://compass-adventure.vercel.app/ (not checkable here)
- https://compass-apparel.vercel.app/ (not checkable here)
- https://compass-ayurveda.vercel.app/ (not checkable here)
- https://compass-baby.vercel.app/ (not checkable here)
- https://compass-bar.vercel.app/ (not checkable here)
- https://compass-books.vercel.app/ (not checkable here)
- https://compass-cafe-tau.vercel.app/ (not checkable here)
- https://compass-cakes.vercel.app/ (not checkable here)
- https://compass-camping.vercel.app/ (not checkable here)
- https://compass-catering.vercel.app/ (not checkable here)
- https://compass-cloud-kitchen.vercel.app/ (not checkable here)
- https://compass-cosmeticclinic.vercel.app/ (not checkable here)
- https://compass-dental.vercel.app/ (not checkable here)
- https://compass-diving.vercel.app/ (not checkable here)
- https://compass-drivingschool.vercel.app/ (not checkable here)
- https://compass-evcharging.vercel.app/ (not checkable here)
- https://compass-fashion.vercel.app/ (not checkable here)
- https://compass-furniture-silk.vercel.app/ (not checkable here)
- https://compass-grocery.vercel.app/ (not checkable here)
- https://compass-hardware.vercel.app/ (not checkable here)
- https://compass-hotel.vercel.app/ (not checkable here)
- https://compass-housecleaning.vercel.app/ (not checkable here)
- https://compass-jewellery.vercel.app/ (not checkable here)
- https://compass-massage.vercel.app/ (not checkable here)
- https://compass-medical-wine.vercel.app/ (not checkable here)
- https://compass-mobile-taupe.vercel.app/ (not checkable here)
- https://compass-musicstore.vercel.app/ (not checkable here)
- https://compass-nails.vercel.app/ (not checkable here)
- https://compass-optical.vercel.app/ (not checkable here)
- https://compass-painting.vercel.app/ (not checkable here)
- https://compass-perfume.vercel.app/ (not checkable here)
- https://compass-pharmacy.vercel.app/ (not checkable here)
- https://compass-plumbing-nine.vercel.app/ (not checkable here)
- https://compass-poolcare.vercel.app/ (not checkable here)
- https://compass-portfolio.vercel.app/ (not checkable here)
- https://compass-resort.vercel.app/ (not checkable here)
- https://compass-restaurant.vercel.app/ (not checkable here)
- https://compass-roofing-one.vercel.app/ (not checkable here)
- https://compass-safari.vercel.app/ (not checkable here)
- https://compass-social-commerce.vercel.app/ (200)
- https://compass-spa.vercel.app/ (not checkable here)
- https://compass-stays.vercel.app/ (not checkable here)
- https://compass-tattoo.vercel.app/ (not checkable here)
- https://compass-tea-spice.vercel.app/ (not checkable here)
- https://compass-theatre.vercel.app/ (not checkable here)
- https://compass-toys.vercel.app/ (not checkable here)
- https://compass-tyres.vercel.app/ (not checkable here)
- https://compass-veterinary.vercel.app/ (not checkable here)
- https://compass-villas.vercel.app/ (not checkable here)
- https://compass-yacht.vercel.app/ (not checkable here)
- https://compass-yoga.vercel.app/ (not checkable here)
- https://horizon-lanka-real-estate.vercel.app/ (not checkable here)
- https://ratna-house-gems-jewellery.vercel.app/ (not checkable here)
- https://saffron-lotus-wedding.vercel.app/ (not checkable here)
- https://volt-mobile-electronics.vercel.app/ (not checkable here)
- https://wa.me/94763651998 (not checkable here)
- https://write-space-lk.vercel.app/ (not checkable here)
- https://www.facebook.com/compassdigital (not checkable here)
- https://www.instagram.com/compassdigital (not checkable here)
- https://www.linkedin.com/company/compassdigital (not checkable here)
