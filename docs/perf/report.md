# Performance report — 156.1 (2026-12-26)

Measurement only. **No code was changed in this task.** Fixes are 156.2.

## How this was measured
- `pnpm build` (Turbopack) for the route map, then `pnpm exec lhci autorun`:
  `pnpm start`, 21 public routes, mobile (412×823, 1.75 DPR), **3 runs each**.
- Full Lighthouse output, per-route report URLs and run spreads:
  `docs/reports/2026-12-26-perf-lighthouse.md`.
- `/impeccable optimize` lens applied for the fix suggestions below (diagnosis
  only; see `.claude/skills/impeccable/reference/optimize.md`).

> **Note on the route-size table.** The Turbopack `pnpm build` output does not
> print the per-route **First Load JS** column, so there is no build-time size
> table to record. The authoritative first-load script figure is Lighthouse's
> `resource-summary:script:size`, which is **159,747 bytes (156 KB) on every
> route** — 1,021 bytes under the 160,768 gate, and the same on all pages
> because the shipped JS is the shared app/runtime bundle (pages are Server
> Components / static). See `docs/perf/budget.md` for the gate rationale.

## Headline
- **Accessibility, Best Practices and SEO = 1.00 on every route. CLS = 0.000
  everywhere. LCP ≤ 1.2 s everywhere** (LCP element is the heading text, so it
  paints with the HTML — no hero-image LCP problem).
- **Script size passes on every route** (156 KB, just under the gate).
- The only failures are **Performance score** and **TBT**. On the LHCI "best
  run" basis, 19 assertions fail across 12 routes; on medians, 12 routes are
  under perf 0.95 and 20 of 21 are over TBT 200 ms.
- **Caveat (important): the host machine was slow** — benchmarkIndex 512–888 and
  very large run-to-run spread (e.g. `/services/ecommerce-websites/` TBT
  442 / 521 / 1824 ms). Simulated CPU throttling multiplies a slow host into
  inflated TBT. **Re-run on CI or an idle machine before acting on TBT**; the CI
  Lighthouse job is the number that gates 156.2.

## Per-route (median of 3 runs)
| Route | Perf | A11y | BP | SEO | LCP ms | CLS | TBT ms | Script B | LCP element | Top 3 fixes |
|---|---|---|---|---|---|---|---|---|---|---|
| / | 0.83 | 1 | 1 | 1 | 1099 | 0 | 697 | 159747 | "Find your way forward." | unused JS 30K · main-thread 2.4s · render-block 350ms |
| /services/ | 0.89 | 1 | 1 | 1 | 946 | 0 | 449 | 159747 | "Everything your business needs online…" | unused JS 30K · legacy JS 14K · render-block 220ms |
| /services/website-design-and-development/ | 0.93 | 1 | 1 | 1 | 923 | 0 | 329 | 159747 | "A website you're proud to share…" | unused JS 30K · legacy JS 14K · render-block 200ms |
| /services/seo/ | 0.96 | 1 | 1 | 1 | 924 | 0 | 234 | 159747 | "Get found on Google…" | unused JS 30K · legacy JS 14K · render-block 220ms |
| /services/pos-systems/ | 0.95 | 1 | 1 | 1 | 999 | 0 | 250 | 159747 | "Bill in seconds…" | unused JS 30K · legacy JS 14K · render-block 170ms |
| /services/mobile-app-development/ | 0.87 | 1 | 1 | 1 | 936 | 0 | 535 | 159747 | "An app your customers understand…" | unused JS 30K · main-thread 2.3s · render-block 170ms |
| /services/ecommerce-websites/ | 0.87 | 1 | 1 | 1 | 947 | 0 | 521 | 159747 | "Start selling online…" | main-thread 2.6s · bootup 1.3s · unused JS 30K |
| /services/custom-software/ | 0.86 | 1 | 1 | 1 | 935 | 0 | 574 | 159747 | "Software built around how your team works…" | main-thread 2.7s · bootup 1.5s · unused JS 30K |
| /get-a-quote/ | 0.93 | 1 | 1 | 1 | 927 | 0 | 305 | 159747 | "Tell us where you want to go." | unused JS 29K · legacy JS 14K · render-block 170ms |
| /about/ | 0.96 | 1 | 1 | 1 | 929 | 0 | 217 | 159747 | "A digital partner you can actually reach." | unused JS 30K · legacy JS 14K · render-block 210ms |
| /contact/ | 0.95 | 1 | 1 | 1 | 923 | 0 | 262 | 159747 | "Let's talk about your project." | unused JS 29K · legacy JS 14K · render-block 160ms |
| /faq/ | 0.93 | 1 | 1 | 1 | 929 | 0 | 327 | 159747 | "The questions owners actually ask." | unused JS 30K · legacy JS 14K · render-block 190ms |
| /process/ | 0.89 | 1 | 1 | 1 | 923 | 0 | 436 | 159747 | "A clear path from first chat to launch…" | main-thread 2.1s · unused JS 30K · render-block 190ms |
| /industries/ | 0.91 | 1 | 1 | 1 | 928 | 0 | 391 | 159747 | "Built for your line of work…" | unused JS 30K · legacy JS 14K · render-block 190ms |
| /industries/retail-shops/ | 0.96 | 1 | 1 | 1 | 926 | 0 | 231 | 159747 | "Sell faster at the counter…" | unused JS 30K · legacy JS 14K · render-block 200ms |
| /industries/restaurants-and-cafes/ | 0.96 | 1 | 1 | 1 | 924 | 0 | 230 | 159747 | "Turn tables faster…" | unused JS 30K · legacy JS 14K · render-block 220ms |
| /industries/travel-and-tourism/ | 0.95 | 1 | 1 | 1 | 923 | 0 | 260 | 159747 | "Win direct bookings…" | unused JS 30K · legacy JS 14K · render-block 200ms |
| /industries/ecommerce-brands/ | 0.99 | 1 | 1 | 1 | 946 | 0 | 142 | 159747 | "An online store built to sell…" | unused JS 30K · legacy JS 14K · render-block 190ms |
| /industries/corporates-and-smes/ | 0.96 | 1 | 1 | 1 | 950 | 0 | 212 | 159747 | "A professional website and software…" | unused JS 30K · legacy JS 14K · render-block 170ms |
| /insights/ | 0.94 | 1 | 1 | 1 | 952 | 0 | 280 | 159747 | "Insights" | main-thread 2.1s · unused JS 30K · render-block 220ms |
| /work/ | 0.91 | 1 | 1 | 1 | 1188 | 0 | 387 | 159747 | "Real businesses, real results." | main-thread 2.4s · unused JS 30K · render-block 60ms |

Worst 3 by performance: **/** (0.83), **/services/custom-software/** (0.86),
then **/services/mobile-app-development/** and **/services/ecommerce-websites/**
tied (0.87).

## The top 3 fixes for 156.2 (apply to all routes; biggest levers first)
The script bundle and the failing opportunities are **the same on every route**,
so the wins are shared-bundle wins, not per-page ones.

1. **Reduce unused JavaScript (~30 KiB/route) and cut main-thread work.** The
   ~156 KB shared bundle ships code not needed for first render. Keep pages as
   Server Components; move any interactive/heavy client code (menu, form logic,
   and especially GSAP if present) behind `dynamic()` import in the one component
   that needs it, so it is not in the global first-load bundle. This is the
   single biggest lever for both Perf score and TBT.
2. **Remove legacy JavaScript (~14 KiB/route).** Transpilation/polyfills for old
   browsers are being shipped. Set a modern `browserslist` / build target so SWC
   stops emitting legacy transforms. Pure config win, no behaviour change.
3. **Cut render-blocking requests (~140–350 ms) and shorten the network
   dependency chain.** Inline critical CSS and preload only the one above-the-fold
   font file; defer the rest. `/` also shows ~700 ms document-latency — confirm
   on CI (likely host-related) before chasing it.

## `/impeccable optimize` notes (diagnosis, no changes)
- **Images / CLS / fonts are already healthy**: CLS 0 and text LCP mean image
  sizing and font loading are not the bottleneck. Do **not** spend 156.2 effort
  there.
- The bottleneck is **JavaScript delivered to every page** (unused + legacy +
  parse/execute), i.e. the "Reduce JavaScript Bundle" lever — code splitting,
  tree shaking, dynamic import. This matches optimize.md's rule: fix the biggest
  bottleneck first, don't optimize what isn't slow.
- Re-measure before/after on CI, not this host.

## Open question for 156.2
TBT numbers here are suspect because of the slow host. Treat the **CI Lighthouse
run** as the source of truth for whether 156.2's fixes clear the budget.
