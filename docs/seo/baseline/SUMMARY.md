# Baseline SEO summary — compassdigital.space (2026-12-14)

Baseline audit of the current WordPress/cPanel site, so we can prove after launch that
nothing was lost. Read-only: no login, no paid APIs, no Google access. Full reports in
this folder (`2026-12-14-audit.md`, `-technical.md`, `-schema.md`, `-local.md`, `-geo.md`).

**Legend:** `NEXT` = the Next.js build must carry this fix over. `WP-only` = artefact of
the WordPress site; do not recreate it, no action needed on the new site.

Site is small and technically clean today: 33 sitemap URLs, all 200, self-canonical, one H1
each, unique titles/descriptions on real pages, alt text on every image, a real 404 page,
server-rendered HTML, small Brotli assets (CSS 16 KB, JS 5 KB). Keep all of that.

## Top 10 issues, priority order

1. **Positioning conflict — "worldwide" vs Sri Lanka.** *(whole site, incl. Organization
   `areaServed`)* Copy says "worldwide" while articles and strategy target Sri Lanka.
   **Fix (NEXT):** pick one market and make titles/H1s/copy/schema agree. **Needs an owner
   decision first** (see open questions) — do not guess the target market.

2. **Sitemap vs robots.txt conflicts.** *( `/get-a-quote/`, `/?s=` )* `/get-a-quote/` is in
   the sitemap but disallowed in `robots.txt`; `/?s=` is disallowed yet advertised as a
   SearchAction. **Fix (NEXT):** only list indexable URLs in the sitemap; keep robots and
   sitemap consistent; drop the `/?s=` SearchAction or make the target crawlable.

3. **Generic/boilerplate meta descriptions.** *( `/privacy/`, `/terms/`, `/cookie-policy/`,
   `/insights/industry/travel-and-tourism/`, `/insights/service/website-design-and-development/` )*
   Five pages share one generic description. **Fix (NEXT):** unique description per page, or
   noindex the thin archives (see #4).

4. **Thin, indexable archive pages.** *(5 pages under `/insights/category|industry|service/...`,
   ~310 words each, titles like "Category: Websites")* **Fix (NEXT):** don't recreate these
   as indexable pages; if kept, `noindex` them and keep them out of the sitemap.

5. **Incomplete Organization / ProfessionalService schema.** Phone `94763651998` not in
   E.164 (`+94...`); no Organization logo; no street address, geo, or hours; `priceRange` is a
   placeholder. **Fix (NEXT):** emit complete, valid schema from `docs/content/facts.md` /
   owner-supplied values. **Needs owner values** (phone, address, hours).

6. **Fake author and dates on articles.** *( `/insights/*` )* Author shown as "CompassAdmin";
   `dateModified` equals `datePublished`. **Fix (NEXT):** real author/byline and real
   published/modified dates.

7. **Self-serving review + wrong date on case study.** *( `/work/ceylonprive-travels/` )*
   Carries self-authored Review markup; `dateCreated` "2023" while image path is 2026/12.
   **Fix (NEXT):** drop the self-review; verify the real facts/date with the owner.

8. **Over-used FAQ / low-value HowTo markup.** FAQPage on 14 pages with likely overlapping
   questions; HowTo on `/process/` with no rich-result value. **Fix (NEXT):** only mark up
   visible, non-duplicate Q&A; drop the HowTo.

9. **Sitemap `lastmod` missing + no favicon.** Sitemap has no `lastmod`; root `/favicon.ico`
   is 404. **Fix (NEXT):** emit real `lastmod` values; add a favicon.

10. **CSP is report-only, pointing at a WP endpoint.** Reports to
    `/wp-json/compass/v1/csp-report`, which disappears on migration. **Fix (NEXT):** enforce a
    static CSP in `next.config` with a new report endpoint. *(The current endpoint itself is
    WP-only — don't recreate it.)*

## GEO / AI-readiness (from geo report)

- `/llms.txt` is 404; AI crawlers allowed by default. **NEXT:** decide llms.txt + crawler
  policy (see tasks 157 / 158.7 / 155).
- Good passage structure, but weak author/entity signals (see #6; `sameAs` profiles
  unverified — owner to confirm).

## Earlier findings (COMDIGIT-142) still to action in the build

GSC + sitemap submission, Google Business Profile, add "Sri Lanka"/"Colombo" to titles and
H1s, Organization + FAQ schema, fill About (team names) / Work showcase / reviews — all
depend on owner-supplied facts.

## Open questions / skipped (need access or an owner decision)

- **Owner decisions:** target market (worldwide vs Sri Lanka), phone number + address + hours
  to publish, whether the `sameAs` social profiles are real, and the CeylonPrive review/date.
- **Needs Google access:** Search Console (indexed pages, queries, coverage), GA4 organic
  traffic, PageSpeed/CrUX field Core Web Vitals.
- **Needs paid API:** backlinks and keyword volumes (Moz / Bing Webmaster / DataForSEO).
- **Needs Google/Maps:** Google Business Profile, citations / NAP consistency, local-pack
  rankings.
- AI-assistant brand-citation checks and Bing/IndexNow status not run.
