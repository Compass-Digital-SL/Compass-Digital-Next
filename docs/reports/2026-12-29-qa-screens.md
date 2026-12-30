# Pre-launch QA: screens (2026-12-29)

Production build at http://localhost:3000. 22 URLs (21 from sitemap.xml plus /no-such-page/) x widths 390, 768, 1024, 1440 = 88 page loads. Screenshots: `docs/reports/2026-12-29-qa-screens/<slug>-<width>.jpg` (88 files). `docs/reports/` is NOT gitignored (the files show as untracked).

## Automated results
- Status: all 200, except the 404 page, which correctly returns 404 (x4).
- Console errors: 264 (3 per load), all from 404 prefetches of /privacy/, /terms/, /cookie-policy/. The 404 page's own document error is excluded.
- Console warnings: 176 (2 per load): Permissions-Policy "Unrecognized feature" browsing-topics and interest-cohort (next.config.ts:78-79).
- Failed requests (network): 0. HTTP 404 sub-requests: 264 (same three URLs).
- Horizontal overflow: 0. Broken images: 0. Pages without exactly one h1: 0.
- Clipped text detector: 3 hits, all the home hero `.heroStage` at 768/1024/1440 (the compass is what is cut, see fault 5).
- Invisible text (opacity < 0.1) after scroll-through: 0.

## Local-only errors
None seen. No /_vercel/insights or speed-insights request failed (the app does not load them off Vercel; see src/lib/analytics/paths.ts:32). The 404s and Permissions-Policy warnings come from the app's own code and config.

## Faults
1. HIGH: /privacy/, /terms/, /cookie-policy/ return 404. Linked from every page footer (src/config/navigation.ts:60-62) and the contact form (src/components/ContactForm/ContactForm.tsx:296), used on /contact/ and /get-a-quote/.
2. MEDIUM: footer crushed at 768, every page (shared component). Five columns start at 768 (src/components/layout/shell.module.css:287-289): logo shrinks to 84x24; "Website design", "POS systems", "Mobile apps", "Our process", "Our work" wrap and run together. Files: home-768.jpg, services_seo-768.jpg, contact-768.jpg, insights-768.jpg.
3. MEDIUM: /work/ "Demo site" badge covers headline text inside several thumbnails at all widths (e.g. Temper & Tide, LISTFUL, OFFCUT, AFTERNOTE). Files: work-390.jpg, work-768.jpg, work-1024.jpg, work-1440.jpg.
4. MEDIUM: /work/ bad thumbnail captures. VELOUR shows an age-gate dialog over a near-black page; Horizon Lanka Properties has a half-faded, unreadable headline. Files: work-390.jpg, work-1440.jpg.
5. LOW, may be intended: home hero compass is cut off by the trust strip (bottom of the dial and S never shown) at 390-1440. src/app/(site)/home.module.css:18-30. Files: home-390.jpg, home-1440.jpg.
6. MEDIUM (content): /insights/ is in the sitemap but only says "No articles yet — check back soon." (src/app/(site)/insights/page.tsx:50). insights-390.jpg, insights-1440.jpg.
7. MEDIUM (content): /work/ says "Real businesses, real results." and that real client work is marked and linked, but every card seen is "Demo site" or "Our product"; no client card (src/app/(site)/work/page.tsx:213). work-390.jpg, work-1440.jpg. The headline is already logged as copy-questions item 38 (docs/NOW.md).
8. LOW: footer at 1024 and 1440 wraps LinkedIn onto its own line; at 1024 "Custom software" wraps. home-1024.jpg, home-1440.jpg.

No other overlaps, invisible page content, misaligned grids or sample images seen. Sampled grey text passes AA (#6e6e73 on #f5f5f7 is about 4.7:1); this was not a full contrast audit.

## Coverage of the visual check
Viewed (as downscaled, tiled copies of the full-page screenshots): all 22 URLs at 390 and 1440; home, /services/seo/, contact, insights at 768 and 1024; work at 768 and 1024 (top part only). Not viewed: the other 17 URLs at 768 and 1024, and the lower part of work at 768/1024.

## Side note
Untracked `src/content/insights/e2e-seed-insight.mdoc` (draft: true, "E2E seed insight") is in the working tree. This audit did not create it; it looks like an e2e leftover and should not be committed.

## Per page and width
"404+fail" = HTTP 404 sub-requests plus failed requests.

| URL | width | status | errors | warnings | 404+fail | overflow px | broken img | clipped | h1 |
|---|---|---|---|---|---|---|---|---|---|
| / | 390 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| / | 768 | 200 | 3 | 2 | 3 | 0 | 0 | 1 | 1 |
| / | 1024 | 200 | 3 | 2 | 3 | 0 | 0 | 1 | 1 |
| / | 1440 | 200 | 3 | 2 | 3 | 0 | 0 | 1 | 1 |
| /services/ | 390 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /services/ | 768 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /services/ | 1024 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /services/ | 1440 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /services/website-design-and-development/ | 390 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /services/website-design-and-development/ | 768 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /services/website-design-and-development/ | 1024 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /services/website-design-and-development/ | 1440 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /services/seo/ | 390 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /services/seo/ | 768 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /services/seo/ | 1024 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /services/seo/ | 1440 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /services/pos-systems/ | 390 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /services/pos-systems/ | 768 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /services/pos-systems/ | 1024 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /services/pos-systems/ | 1440 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /services/mobile-app-development/ | 390 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /services/mobile-app-development/ | 768 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /services/mobile-app-development/ | 1024 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /services/mobile-app-development/ | 1440 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /services/ecommerce-websites/ | 390 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /services/ecommerce-websites/ | 768 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /services/ecommerce-websites/ | 1024 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /services/ecommerce-websites/ | 1440 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /services/custom-software/ | 390 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /services/custom-software/ | 768 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /services/custom-software/ | 1024 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /services/custom-software/ | 1440 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /industries/ | 390 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /industries/ | 768 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /industries/ | 1024 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /industries/ | 1440 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /industries/retail-shops/ | 390 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /industries/retail-shops/ | 768 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /industries/retail-shops/ | 1024 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /industries/retail-shops/ | 1440 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /industries/restaurants-and-cafes/ | 390 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /industries/restaurants-and-cafes/ | 768 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /industries/restaurants-and-cafes/ | 1024 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /industries/restaurants-and-cafes/ | 1440 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /industries/travel-and-tourism/ | 390 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /industries/travel-and-tourism/ | 768 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /industries/travel-and-tourism/ | 1024 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /industries/travel-and-tourism/ | 1440 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /industries/ecommerce-brands/ | 390 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /industries/ecommerce-brands/ | 768 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /industries/ecommerce-brands/ | 1024 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /industries/ecommerce-brands/ | 1440 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /industries/corporates-and-smes/ | 390 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /industries/corporates-and-smes/ | 768 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /industries/corporates-and-smes/ | 1024 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /industries/corporates-and-smes/ | 1440 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /work/ | 390 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /work/ | 768 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /work/ | 1024 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /work/ | 1440 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /about/ | 390 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /about/ | 768 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /about/ | 1024 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /about/ | 1440 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /process/ | 390 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /process/ | 768 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /process/ | 1024 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /process/ | 1440 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /faq/ | 390 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /faq/ | 768 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /faq/ | 1024 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /faq/ | 1440 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /insights/ | 390 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /insights/ | 768 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /insights/ | 1024 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /insights/ | 1440 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /contact/ | 390 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /contact/ | 768 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /contact/ | 1024 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /contact/ | 1440 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /get-a-quote/ | 390 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /get-a-quote/ | 768 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /get-a-quote/ | 1024 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /get-a-quote/ | 1440 | 200 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /no-such-page/ | 390 | 404 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /no-such-page/ | 768 | 404 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /no-such-page/ | 1024 | 404 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
| /no-such-page/ | 1440 | 404 | 3 | 2 | 3 | 0 | 0 | 0 | 1 |
