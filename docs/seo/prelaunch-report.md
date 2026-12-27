# SEO check before launch (task 157.4)

**Status: in progress.** Checked 2026-12-27 on a local production build of `main` (`419d6ed`),
against the saved baseline in `docs/seo/baseline/` and `docs/seo/url-map.csv`.
Not run yet: `/seo audit`, `/seo technical`, `/seo geo`, `/seo agentic` and `/seo drift baseline`
on the Vercel preview.

## What is good

- 21 of the 28 indexable old pages marked "keep" load at the same address. The other 7 are item 1 below.
- All 6 mapped redirects answer 301 in one hop. `/search/` and `/comments/feed/` answer 410.
- Every page that loads has one title, one main heading, one description (98 to 149 characters)
  and a canonical address on compassdigital.space.
- The sitemap lists 21 pages, all load, and none is missing a link from the site.
- `robots.txt` and the sitemap no longer contradict each other (baseline issue 2).
- `/favicon.ico` now loads (baseline issue 9). The security policy is enforced, not report-only
  (baseline issue 10).

## Fixed in this task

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

### 3. Decide whether the shorter pages are enough to keep rankings
The baseline recorded 1,100 to 2,000 words on the old service and industry pages. The new ones
have about 180 to 275 words, including menu and footer. A big cut in text is a ranking risk
when a site moves.
**Done when:** Harsha has decided, page by page, to keep the short copy or add approved detail
(questions and answers, what is included, how it works).

### 4. Decide on a file for AI assistants (`/llms.txt`)
It answers 404, as on the old site. It is optional and Google ignores it.
**Done when:** Harsha has said yes or no.
