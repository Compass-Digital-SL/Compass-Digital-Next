# Performance budgets

These budgets are enforced in CI by Lighthouse CI on every pull request and on
pushes to `main`. A miss fails the `lighthouse` job.

## The budgets (mobile)

| Metric | Budget |
| --- | --- |
| Performance score | ≥ 0.95 |
| Accessibility score | ≥ 0.95 |
| Best Practices score | ≥ 0.95 |
| SEO score | ≥ 0.95 |
| Largest Contentful Paint (LCP) | ≤ 2500 ms |
| Cumulative Layout Shift (CLS) | ≤ 0.1 |
| Total Blocking Time (TBT) | ≤ 200 ms |
| Script resources (first load) | ≤ ~150 KB (153600 bytes) |

TBT is the lab proxy for INP (< 200 ms field target in CLAUDE.md). Lighthouse
runs the mobile form factor (emulated 412×823, 1.75 DPR), 3 runs per route.

## Where they live

- **`lighthouserc.json`** (repo root) — the assertions above and the **route
  list**. Each route to test is an entry in `ci.collect.url`. Today only `/` is
  listed; add every new public route here as pages are built, so each one is
  held to the budgets.
- **`.github/workflows/ci.yml`** — the `lighthouse` job builds the app and runs
  Lighthouse CI.
- **`.claude/rules/perf.md`** — the same budgets as a rule for editing sessions.

## Run Lighthouse CI locally

```bash
pnpm install
pnpm build
pnpm exec lhci autorun
```

`lhci autorun` starts the production server (`pnpm start`), runs Lighthouse 3
times per route, and asserts the budgets. Results upload to temporary public
storage; the run prints a report URL. A failing assertion exits non-zero, the
same as in CI.
