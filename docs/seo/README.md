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
