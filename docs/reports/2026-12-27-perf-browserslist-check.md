# Browserslist JavaScript check (2026-12-27)

Lighthouse, mobile, 1 run per URL, local `pnpm start` on the existing `.next` build (built 18:03, after the `package.json` edit at 17:49). No code or config changed.

| URL | Script bytes | Legacy-JS savings | Unused-JS savings | Perf | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|
| / | 160556 | 14143 B (~14 KiB) | 30543 B | 98 | 1199 ms | 152 ms | 0 |
| /services/custom-software/ | 160556 | 14143 B (~14 KiB) | 30529 B | 85 | 925 ms | 601 ms | 0 |

Baseline: script 159747 B, legacy-JS ~14 KiB, unused-JS ~30 KiB.

## Result
- Script bytes did not drop: +809 B against the baseline. The `lighthouserc.json` gate is 160768 B, so 212 B of headroom remain.
- Legacy-JS savings did not shrink. The audit is reported as `legacy-javascript-insight`.
- Flagged chunk for both audits: `/_next/static/chunks/14gpkcvyyda5r.js` (72365 B; about 30.5 KB unused).
- Flagged signals: Array.prototype.at, flat, flatMap, Object.fromEntries, Object.hasOwn, String.prototype.trimStart, trimEnd.
- Inference, not verified: these look like Next.js's bundled client polyfills, which browserslist does not remove.
- /services/custom-software/ TBT 601 ms exceeds the 200 ms budget and gave perf 85. This is a single run, so it may be noise; repeat with 3 runs before acting.

LHR files: `.lighthouseci/lhr-1798374981024-237700.json`, `.lighthouseci/lhr-1798374996697-324200.json`.
