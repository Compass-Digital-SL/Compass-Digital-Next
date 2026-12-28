# SEO pre-launch audit, 2026-12-27 (audit, technical, GEO, agentic)

Target: local production build at http://localhost:3100. claude-seo 3.0.1 scripts run directly (skill files read, slash skills not invoked). No code changed.

## Result

No Critical or High NEW finding. 4 Medium, 6 Low. The launch blockers already recorded (404 pages and footer links, short pages) still stand.

All 21 sitemap URLs: 200, one h1, no heading-level skips, unique title and description (98 to 149 characters), self-canonical on compassdigital.space, 4 Open Graph tags, server-rendered, images with alt and dimensions. Only broken internal links: /privacy/, /terms/, /cookie-policy/ (known). No horizontal scroll or console errors at 390 px on 4 pages.

Lighthouse 13.9 (mobile default, localhost, so speed is indicative only):

| Page | Perf | A11y | BP | SEO | Agentic | LCP | CLS | TBT | Weight |
|---|---|---|---|---|---|---|---|---|---|
| / | 99 | 100 | 100 | 100 | pass | 1.1 s | 0 | 150 ms | 245 KiB |
| /services/seo/ | 99 | 100 | 100 | 100 | pass | 0.9 s | 0 | 130 ms | 248 KiB |
| /contact/ | 99 | 100 | 100 | 100 | pass | 0.9 s | 0 | 140 ms | 247 KiB |
| /work/ | 100 | 100 | 100 | 100 | pass | 1.1 s | 0 | 70 ms | 732 KiB |

## New findings

### Medium
1. **/work/ promises client work that is not on the page.** `src/app/(site)/work/page.tsx:84` description says "including our work for CeylonPrivé Travels". CeylonPrivé appears only in the meta/OG/Twitter description, not in the visible page (its case study is a draft). The visible intro also says real client work links to the full story, and none does; the heading "Real businesses, real results." sits over demo sites. Fix: publish the case study, or change the description and copy (small code fix; wording is the owner's).
2. **/insights/ is empty but indexable.** 34 words in main ("No articles yet"), listed in the sitemap (`src/app/sitemap.ts:47`) and the menu. Fix: publish at least one article before launch, or noindex and drop from the sitemap until then. Owner decision.
3. **Sitemap lastmod is the build time on all 21 URLs** (`src/app/sitemap.ts:25` and `:62`), so every deploy says every page changed. Google ignores lastmod that is not accurate. Fix: per-page dates, or omit. Small code fix. (Baseline 9 only half met.)
4. **Business schema is thinner than the live site.** Only `Organization` (`src/lib/seo/jsonld.ts:25-55`); the live site also had `ProfessionalService`. No opening hours although facts.md has "Always open". No street address exists, so none should be added. Owner decision, then small code fix.

### Low
5. `/work/` ships full-size 1200x750 screenshots to phones: Lighthouse estimates 333 KiB savings. `src/components/content/WorkCard.tsx:76`. Small code fix (smaller files or srcset).
6. `/og?title=...` draws any visitor-supplied text on the branded share card (`src/app/og/route.tsx:40`, verified 200 image/png). Someone could make a misleading image on the company domain. Small code fix (allow only known titles, or sign the URL).
7. CSP is enforced but has no report endpoint (`next.config.ts:22-39`); baseline 10 asked for one. Small code fix, or accept.
8. 404 page title repeats the brand: "Page not found — Compass Digital | Compass Digital" (`src/app/not-found.tsx:7`). Small code fix.
9. No stated policy for AI crawlers (training vs search) and no Content-Signal line (`src/app/robots.ts`). Everything is allowed today. Owner decision, optional.
10. Each industry page has only 2 to 3 inbound internal links (hub plus a few service pages); service pages have 20. Adding them to the footer or related links is a small code fix, optional.

## GEO
- Good: server-rendered text (451 words on home without JavaScript), crawlers allowed, real FAQ with matching FAQPage markup, clear "who, where, what" in schema.
- Weak: entity signals. `sameAs` lists LinkedIn only (`jsonld.ts:45`, already recorded); no named people (held by owner); no reviews (none exist yet). Question-and-answer passages exist only on /faq/. Short service pages give answer engines little to quote (already recorded).
- llms.txt: absent (already recorded).

## Agentic
- Lighthouse agentic-browsing: all applicable audits pass (accessibility tree, CLS). No div-onclick widgets, no unlabelled inputs.
- WebMCP, llms.txt, ARD, UCP, agent card, Markdown delivery: absent. All optional; no action recommended for this site.

## Baseline 10 issues
| # | Issue | Status |
|---|---|---|
| 1 | Worldwide vs Sri Lanka | Fixed (owner chose worldwide, 2026-12-16; copy and schema agree) |
| 2 | Sitemap vs robots | Fixed |
| 3 | Boilerplate descriptions | Fixed on built pages; /privacy/ /terms/ /cookie-policy/ not built |
| 4 | Thin archives | Fixed (301, three sampled) |
| 5 | Organization schema | Mostly: +94 phone, logo (180 px), placeholder priceRange gone; no hours; see finding 4 |
| 6 | Fake author/dates | Fixed in code (`jsonld.ts:144-151`); no article live to verify |
| 7 | Self-review on case study | Fixed in code (Article only, no Review); page is a 404 draft, date not verifiable |
| 8 | FAQ/HowTo overuse | Fixed (FAQPage on /faq/ only, no HowTo) |
| 9 | lastmod and favicon | Favicon fixed; lastmod partial (finding 3) |
| 10 | CSP report-only | Enforced; no report endpoint (finding 7) |

## Tool results rejected as false positives
- "Canonical points elsewhere" and "no HTTP to HTTPS redirect": local-run artefacts.
- "Thin content" /about/ and short title /work/: heuristics, not Google rules.
- "First image lazy loaded" on /work/: it starts at 810 px of an 844 px phone screen and LCP is 1.1 s; not actionable alone.

## Skipped
- render_page.py and agent_ux_check.py rendered pass: the tool's Chromium is not installed (Lighthouse and Playwright with /opt/pw-browsers/chromium used instead).
- TLS, www and http redirect: local HTTP. Check on the real domain.
- PSI, CrUX, Search Console, GA4, backlinks, brand-mention and AI-citation checks, IndexNow: need Google or paid APIs, or send data out; not allowed.
- /seo drift baseline: not requested. Vercel preview not audited.
- Visual design and screenshots review: outside this audit's scope.
