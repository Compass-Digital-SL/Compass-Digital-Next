Last finished step: 153.2
Next step: 153.3
Status: done
PR: https://github.com/Compass-Digital-SL/Compass-Digital-Next/pull/11
What changed: Added GitHub Actions CI (pull_request + push to main): lint, typecheck, unit tests, built-app Playwright e2e, Lighthouse CI mobile budgets (perf/a11y/best-practices/SEO >= 0.95, LCP <= 2500 ms, CLS <= 0.1, TBT <= 200 ms, scripts <= ~150 KB), pnpm prod audit (fail on high/critical), and a non-blocking Impeccable design check; plus Dependabot (npm + github-actions, weekly), lighthouserc.json, @lhci/cli dev dep, and docs/perf/README.md.
Open questions: GitHub setting only Harsha can do — protect main: require status checks quality, e2e, lighthouse, security to pass before merging (leave report-only "design" unselected until 155.2). CI on PR #11 was running (5 checks) at hand-off; confirm green before merge. 153.3 plan change: treat /admin as private (noindex, no caching), leave CSP room for the 161.1 editor. DESIGN.md ## Open still lists round-2 design decisions pending. Design preview PRs #7/#8 now merged.
Waiting on Harsha for: require-CI-checks branch protection on main; Vercel account (153.4); sample-site list; real client quotes; About story, team names/roles/photos, office address; FAQ answers; real photos; real LKR prices; sameAs profiles; content-admin choices (161.1).
