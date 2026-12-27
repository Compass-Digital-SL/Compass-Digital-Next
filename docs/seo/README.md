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

### New-site snapshot for launch day (task 157.4)

`docs/seo/baseline/prelaunch-drift.db` holds the **new** site's 21 pages, taken 2026-12-27 from a local
production build. The addresses were changed from `localhost` to `https://compassdigital.space` so the
launch-day compare finds them. The snapshot above holds the **old** site; keep both.

1. On the launch machine, back up `~/.cache/claude-seo/drift/baselines.db` if it exists.
2. Copy `prelaunch-drift.db` over it, keeping the name `baselines.db`.
3. After launch, run `/seo drift compare https://compassdigital.space/` and the same for each page.
   Changes made after 2026-12-27 show up as differences, so retake the snapshot if pages change a lot.

## URL inventory & map (task 44.2)

- **Raw inventory:** `docs/seo/raw-urls.csv` — 53 unique URLs collected read-only on
  2026-12-14 from the live sitemap, robots.txt and an internal-link crawl (full log in
  `docs/seo/baseline/2026-12-14-url-inventory.md`). No login, no paid API, no Google access.
- **Map:** `docs/seo/url-map.csv` (columns: old_url, http_status, title, meta_description,
  h1, indexable, new_url, action, reason).
- **Redirects:** `docs/seo/redirects.json` — 6 × 301, no chains, all trailing-slash.

### Counts
28 pages kept at the same slug · 6 × 301 (3 category archives → `/insights/`, 1 industry +
1 service taxonomy → matching page, 1 feed) · 2 × 410 (`/search/`, `/comments/feed/`) ·
1 noindex keep (`/thank-you/`) · 16 query-string filter/prefill variants (canonical to their
base page — not indexed, no redirect).

### Trailing-slash policy
**Trailing slash on every page URL** (`trailingSlash: true` in `next.config.ts`). Every indexed
URL on the old site ends in `/`, so this keeps them identical. A URL typed without the slash gets
one 301 to the version with it. That rule is ours (`src/lib/seo/redirects.ts`), not Next's
built-in 308, so an old URL without its slash still moves in a single hop.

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

## Redirects (task 157.3)

All rules live in `src/lib/seo/redirects.ts`, which `next.config.ts` loads.

### How to add a redirect
1. Add one line to `docs/seo/redirects.json`:

   ```json
   { "source": "/old-page/", "destination": "/new-page/" }
   ```

   Both start and end with `/`. It becomes a 301 and also matches `/old-page` without the slash.
2. Point `destination` at the **final** page, never at another redirect. If a page moves twice,
   update the older line too.
3. Run `pnpm test`. It fails on a chain, a duplicate or a missing slash. The e2e suite then
   checks that every line answers 301 in one hop and that its target loads.

Redirects are read at build time, so a new one goes live with the next deploy.

### What happens to old WordPress URLs
| Old URL | Answer |
|---|---|
| Rows in `redirects.json` | 301 to the listed page |
| Other `/insights/category/…`, `/insights/tag/…`, `/insights/page/…`, `/category/…`, `/tag/…`, `/author/…` | 301 to `/insights/` |
| Other `/insights/industry/…` and `/insights/service/…` | 301 to `/industries/` and `/services/` |
| `/feed/…`, `/insights/feed/`, `/insights/<post>/feed/` | 301 to `/insights/` |
| `/?p=<id>`, `/?cat=<id>` | 301 to `/insights/` |
| `/index.php` | 301 to `/` |
| `/wp-sitemap.xml` and its sub-sitemaps | 301 to `/sitemap.xml` |
| `/wp-admin/…`, `/wp-login.php` | 410 Gone (Harsha, 2026-12-25) |
| `/search/…`, `/comments/feed/` | 410 Gone |
| `/wp-content/uploads/…` and anything else | 404. The 44.2 inventory lists no upload URLs; add a row if Search Console shows one with traffic. |

A `/work/<slug>/` or `/insights/<slug>/` address with no page returns a real 404.
