# SEO check before launch (task 157.4)

Checked 2026-12-27 on a production build of this branch, run locally, against the saved baseline in
`docs/seo/baseline/`, `docs/seo/url-map.csv` and the live site. Harsha agreed to the local build
because the Vercel preview asks for a login. Tool: claude-seo 3.0.1 (audit, technical, geo, agentic).
Full findings: `docs/reports/2026-12-27-seo-prelaunch.md`.

**Result:** the only launch blockers are the missing pages (items 1 and 2). The audits found nothing
new that is critical or high.

**Not checked:** HTTPS, certificates, redirects and real speed on Vercel; Google data (Search Console);
backlinks. Check HTTPS and speed again once the preview or live site can be opened.

## What is good

- 21 of the 28 indexable old pages marked "keep" load at the same address. The other 7 are item 1 below.
- The live sitemap still lists 33 pages, and all of them are in our URL map. Live page titles have
  not changed since the baseline.
- All 6 mapped redirects answer 301 in one hop. `/search/` and `/comments/feed/` answer 410.
- Every page that loads has one title, one main heading, one description (98 to 149 characters)
  and a canonical address on compassdigital.space.
- The sitemap lists 21 pages, all load, and none is missing a link from the site.
- `robots.txt` and the sitemap no longer contradict each other (baseline issue 2).
- `/favicon.ico` now loads. The security policy is enforced, not report-only.

- Lighthouse (mobile, local, so speed is only a guide): performance 99 to 100; accessibility, best
  practices and SEO 100 on the home, SEO service, contact and Our work pages.
- Of the 10 baseline issues: 1, 2, 4 and 8 are fixed. 3 is fixed on the pages that exist. 6 and 7 are
  fixed in code, but no article or case study is live to confirm it. 5, 9 and 10 are partly done
  (items 5, 6 and 9).

## Fixed in this task

- "Page not found" page: the browser title named the brand twice. It now names it once.

- Insights page: the main heading was only "Insights". It now uses the approved copy,
  "Plain advice on getting your business online.", which is also the old site's heading.

## To do: Jira-ready items

### 1. Bring back 7 old pages that Google can index today (blocks launch)
These load on the old site and answer 404 on the new one:
- `/privacy/`, `/terms/`, `/cookie-policy/`
- `/insights/website-cost-sri-lanka/`, `/insights/get-found-on-google-sri-lanka/`,
  `/insights/choosing-a-pos-system-sri-lanka/`
- `/work/ceylonprive-travels/`

`/thank-you/` also answers 404. It was never indexed, so it only needs a page if the forms
still send people there.
**Done when:** each one loads, or has a redirect Harsha has agreed to.

### 2. Fix the three broken footer links (blocks launch)
`/privacy/`, `/terms/` and `/cookie-policy/` are linked from all 21 pages and answer 404.
**Done when:** a crawl of the site finds no broken internal link. Item 1 solves this.

### 3. Decide whether the shorter pages are enough to keep rankings (decide before launch)
Words in the main part of each page (no menu or footer), old live site against the new build,
measured 2026-12-27:

| Page | Old | New |
|---|---|---|
| Home | 1,718 | 364 |
| Service pages (6) | 922 to 1,053 | 191 to 249 |
| Industry pages (5) | 898 to 1,008 | 163 to 192 |
| About | 631 | 149 |
| Our process | 661 | 221 |
| FAQ | 724 | 306 |

The new pages follow the approved copy; the short length is a choice, not a build error. But the
main text is about 75 to 80% shorter on service and industry pages, and that is a ranking risk
when a site moves. On the pages sampled (POS, retail shops), the old ones also had questions and
answers, which the new copy does not.
**Done when:** Harsha has decided, page by page, to keep the short copy or add approved detail
(questions and answers, what is included, how it works). Service pages matter most.

### 4. Decide on a file for AI assistants (`/llms.txt`)
It answers 404, as on the old site. It is optional and Google ignores it.
**Done when:** Harsha has said yes or no.

### 5. Sitemap: stop saying every page changed on every deploy
Every fixed page shows the build time as its "last changed" date (`src/app/sitemap.ts`). Google ignores
dates it can't trust. Step 157.2 asked for a date on every page, so this needs a yes from Harsha.
**Suggested:** leave the date off the fixed pages; keep it on articles and case studies, where it is real.
**Done when:** the sitemap only shows real dates.

### 6. Business details for Google are thinner than on the live site
The new site describes us as an Organization only (`src/lib/seo/jsonld.ts`). The live site also uses
ProfessionalService, and `facts.md` has opening hours that we don't publish.
**Done when:** Harsha has decided whether to add the business type and hours.

### 7. Our work page promises client work it doesn't show
The approved description says "including our work for CeylonPrivé Travels", but that case study is still
a draft, so only demo sites show. The heading "Real businesses, real results." has the same problem.
**Done when:** the case study is published, or Harsha has approved new wording.

### 8. Insights page is empty but open to Google
It says "No articles yet" and is in the sitemap and menu.
**Done when:** at least one article is published before launch, or the page is hidden from Google until then.

### 9. Smaller improvements
- Our work: phones download full-size screenshots, about 333 KiB more than needed (`WorkCard.tsx`).
- Share images: `/og?title=…` draws any text on our branded card, so someone could make a misleading
  image on our domain (`src/app/og/route.tsx`). Limit it to our own titles.
- Security policy: nothing collects reports when it blocks something (`next.config.ts`).
- Industry pages have only 2 to 3 links from other pages. Service pages have about 20.
- No stated rule for AI crawlers in `robots.txt`; everything is allowed today. Harsha to decide.
