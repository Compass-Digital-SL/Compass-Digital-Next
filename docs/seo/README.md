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
25 pages kept at the same slug · 6 × 301 (3 slug trims + 2 thin-archive taxonomy +
1 feed) · 3 thin category archives → `/insights/` (301) · 2 × 410 (`/search/`,
`/comments/feed/`) · 1 noindex keep (`/thank-you/`) · 16 query-string filter/prefill
variants (canonical to their base page — not indexed, no redirect).

### Trailing-slash policy
**Trailing slash on every URL** (`next.config` `trailingSlash: true`). Every indexed URL
today ends in `/`, so this keeps them byte-identical and avoids a site-wide redirect.
All `redirects.json` sources and destinations use the trailing slash to prevent chains.

### URL decisions — things I was unsure about (for Harsha)
1. **Slug trims (3).** `website-design-and-development → website-design`,
   `mobile-app-development → mobile-apps`, `ecommerce-websites → ecommerce`. Each is a 301,
   so ranking is preserved, but it does change an indexed URL. **OK to trim, or keep the old
   slugs?** (If keep, delete those 3 rows from redirects.json and set the map rows to `keep`.)
2. **Thin taxonomy archives (5).** WP category/industry/service archives (~310 words,
   "Category: Websites" titles). Not rebuilt as indexable pages; 301'd to the closest real
   page (categories → `/insights/`; the two single-topic ones → their industry/service page).
   This matches baseline issue #4. **Agree?**
3. **`/feed/`.** 301'd to `/insights/` for now. Alternative: publish a real RSS feed on the
   new site and keep `/feed/` live. **Do we want an RSS feed?**
4. **Pages I'd drop (410) — please confirm:** `/comments/feed/` (WP comments feed; the new
   site has no comments) and `/search/` (already a 404/noindex WP search page). Neither is a
   content page; neither should keep traffic. **OK to let both return 410?**
5. **`/get-a-quote/` robots conflict** (baseline #2): it's indexable and in the sitemap yet
   `Disallow`ed in robots.txt. Kept at the same URL; the build (task 157) must make robots +
   sitemap agree — decide whether `/get-a-quote/` is indexable or excluded from both.
6. **No Search Console access**, so any *old* indexed URL that no longer appears in the
   sitemap or internal links can't be seen here. Pull the GSC indexed-pages list before
   launch and add any extras to this map.
