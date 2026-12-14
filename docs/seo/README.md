# SEO docs

Baseline, URL map, redirects and keyword plan for the Compass Digital rebuild.

## Baseline (task 44.1)

- Reports: `docs/seo/baseline/` — one Markdown file per audit, dated.
  See `docs/seo/baseline/SUMMARY.md` for the top 10 issues and what the new site must carry.
- Audited `https://compassdigital.space` read-only on 2026-12-14 (no login, no paid APIs, no
  Google access — see SUMMARY.md "Open questions / skipped").

### Drift baseline — how to compare after launch (task 159.3)

A drift snapshot of all 33 sitemap URLs was stored by `/seo drift baseline` so we can prove
nothing regressed after launch.

- **Stored at:** `C:\Users\User\.cache\claude-seo\drift\baselines.db` (SQLite; home page is
  id 1, then the other 32 sitemap URLs). Core Web Vitals fields are null (skipped — no API key).
- **Compare command (159.3):**

  ```text
  /seo drift compare https://compassdigital.space
  ```

- **Per-page compare** (run once per URL if the slash command is unavailable):

  ```text
  "C:/Users/User/.claude/plugins/cache/agricidaniel-claude-seo/claude-seo/2.7.1/scripts/claude-seo" run drift_compare.py <url> --skip-cwv
  ```

- **Important:** the baseline DB lives in this user's home folder, so run the compare on the
  **same machine**. Back it up by copying `baselines.db` into the repo or Drive before launch.

## URL inventory & map (task 44.2)

- **Raw inventory:** `docs/seo/raw-urls.csv` — 53 unique URLs collected read-only on
  2026-12-14 from the live sitemap, robots.txt and an internal-link crawl (full log in
  `docs/seo/baseline/2026-12-14-url-inventory.md`). No login, no paid API, no Google access.
- **Map:** `docs/seo/url-map.csv` (columns: old_url, http_status, title, meta_description,
  h1, indexable, new_url, action, reason).
- **Redirects:** `docs/seo/redirects.json` — 9 × 301, no chains, all trailing-slash.

### Counts
28 pages kept at the same slug · 6 × 301 (3 category archives → `/insights/`, 1 industry +
1 service taxonomy → matching page, 1 feed) · 2 × 410 (`/search/`, `/comments/feed/`) ·
1 noindex keep (`/thank-you/`) · 16 query-string filter/prefill variants (canonical to their
base page — not indexed, no redirect).

### Trailing-slash policy
**Trailing slash on every URL** (`next.config` `trailingSlash: true`). Every indexed URL
today ends in `/`, so this keeps them byte-identical and avoids a site-wide redirect.
All `redirects.json` sources and destinations use the trailing slash to prevent chains.

### URL decisions — resolved (best-practice defaults; owner deferred the call, 2026-12-14)
1. **Keep every existing page slug — no trims.** The verbose slugs
   (`website-design-and-development`, `mobile-app-development`, `ecommerce-websites`) already
   rank and carry extra keywords. Migration rule: don't change a working URL without a reason.
   Zero ranking risk, no redirects to maintain.
2. **Thin taxonomy archives (5) → 301 to the closest real page.** Categories → `/insights/`;
   the single industry/service archives → their matching `/industries/` / `/services/` page.
   Matches baseline issue #4 (don't rebuild thin archives as indexable).
3. **`/feed/` → 301 to `/insights/`.** No real RSS value for a small-business site; not worth
   the build/maintenance. Revisit only if a content/newsletter programme starts.
4. **`/comments/feed/` and `/search/` → 410 (gone).** WP-only, no content value; a 410 tells
   Google to drop them cleanly. Neither is indexed today.
5. **`/get-a-quote/` → make it indexable.** Remove the robots `Disallow`, keep it in the
   sitemap (build task 157). It's the main "talk to us" page, so let it rank for quote/pricing
   searches instead of hiding it. Fixes the robots↔sitemap conflict (baseline #2).

### Still needs a human before launch
- **No Search Console access**, so any *old* indexed URL that no longer appears in the sitemap
  or internal links is invisible here. Pull the GSC indexed-pages list before launch and add
  any extras to this map so nothing 404s.
