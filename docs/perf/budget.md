# Speed budget (confirmed)

Confirmed by Harsha on 2026-12-26 (step 156.1): the suggested budget is accepted
as-is, unchanged from CLAUDE.md and `.claude/rules/perf.md`.

## The budget (mobile)

| Metric | Budget | Notes |
| --- | --- | --- |
| Lighthouse Performance | ≥ 95 | mobile |
| Lighthouse Accessibility | ≥ 95 | mobile |
| Lighthouse Best Practices | ≥ 95 | mobile |
| Lighthouse SEO | ≥ 95 | mobile |
| Largest Contentful Paint (LCP) | < 2.5 s | aim for 1.5 s |
| Cumulative Layout Shift (CLS) | < 0.1 | |
| Interaction to Next Paint (INP) | < 200 ms | field; lab proxy is TBT < 200 ms |
| First-load JS per page | ~150 KB | page code target |

## Enforcement

`lighthouserc.json` already matches this budget: performance, accessibility,
best-practices and SEO assertions are each `minScore: 0.95`, LCP ≤ 2500 ms,
CLS ≤ 0.1, TBT ≤ 200 ms. No change was needed in 156.1.

The script-size gate in `lighthouserc.json` is **157 KB (160768 bytes)**, not
150 KB. This is a deliberate, documented allowance: two fixed structural costs
(the `(site)` layout boundary that isolates the `/keystatic` editor, ~0.9 KB;
and the `/og` image + favicon/app-icon routes' Turbopack manifest entries,
~1.2 KB) sit on top of page code on every route. The ~150 KB target still holds
for page code itself; the gate absorbs those fixed costs. See `docs/security.md`
and the `_note` in `lighthouserc.json`.
