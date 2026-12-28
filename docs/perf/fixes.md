# Performance fixes — 156.2 (2026-12-28)

**Outcome: closed as already-within-budget. No application code changed.**
Decision by Harsha, 2026-12-28, after the investigation below.

## What 156.2 asked
Fix the biggest speed problems in order of impact from `docs/perf/report.md`
(156.1), with CI's Lighthouse check passing.

## What the investigation found
The site already meets the budget, and the remaining Lighthouse "opportunities"
are **Next.js framework baseline, not our code**, so there was no safe,
worthwhile code change to make.

- **Already optimal (leave as-is):**
  - Accessibility, Best Practices, SEO = 1.00 on every route.
  - **CLS = 0** everywhere; **LCP ≤ 1.2 s** (the LCP element is heading text, so
    it paints with the HTML — no image-LCP problem).
  - Fonts: `next/font/local`, 2 weights only (400/500), woff2, `display: swap`,
    `preload`, `adjustFontFallback` → no font layout shift. (`src/fonts/general-sans.ts`)
  - Images: `next/image` with AVIF/WebP configured (`next.config.ts`).
  - Vercel Analytics + Speed Insights are **lazy-loaded on idle** in their own
    chunk, so they are not in first-load JS. (`src/components/analytics/Analytics.tsx`)
  - `Header` is a Server Component; only the genuinely interactive pieces
    (`SiteNav`, `ContactForm`) are Client Components; markdoc renders
    server-side. First-load JS is already lean and route-independent.
  - **CI Lighthouse is green on `main`** — the budget is met in the controlled CI
    environment.

- **Residual Lighthouse opportunities are framework baseline, not removable
  safely:** `legacy-javascript` (~14 KiB) and `unused-javascript` (~30 KiB) both
  sit inside Next's own polyfill/runtime chunk (`/_next/static/chunks/…`), not in
  our source. See `docs/reports/2026-12-26-perf-lighthouse.md`.

- **Tried and reverted: a modern `browserslist`.** Adding an ES2020-era target to
  cut the legacy-JS transforms made **no difference** — script size went 159,747
  → 160,556 bytes (still under the 160,768 gate) and the `legacy-javascript`
  savings were unchanged, because the finding is in Next's polyfill chunk which
  browserslist does not control in Next 16 / Turbopack. Reverted.
  Evidence: `docs/reports/2026-12-27-perf-browserslist-check.md`.

- **Local TBT "failures" were the audit host**, not the site (benchmarkIndex
  512–888, wide run-to-run spread). CI is the source of truth and it passes.

## One optional future lever (not applied)
`experimental.inlineCss` in `next.config.ts` would inline CSS and remove the
render-blocking stylesheet request (~140–350 ms per the audit). It is low-risk
here (the public CSP already allows `'unsafe-inline'` styles) but is an
experimental flag, so it was left out of 156.2. Revisit only if real-user field
data (156.3) shows render-blocking CSS hurting FCP/LCP.

## Net
No code change in 156.2. The speed budget is already met; the biggest remaining
numbers are framework baseline. Real-user monitoring is set up in 156.3.
