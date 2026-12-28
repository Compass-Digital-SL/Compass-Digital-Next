# Lighthouse CI, mobile, 2026-12-26

Command: `pnpm exec lhci autorun` (existing `.next` build, `pnpm start`, 21 routes x 3 runs). Exit 1.

Result: **FAIL**. 19 assertion failures on 12 of 21 routes. Only performance score and TBT fail; accessibility, best-practices, SEO, LCP, CLS and script size pass on every route.

## Reading the numbers
- LHCI asserts on the **best** of the 3 runs (its default "optimistic" aggregation). The table shows the **median**, so more routes are below budget on medians (performance < 0.95: 12; TBT > 200 ms: 20).
- The host benchmarkIndex was 512 to 888 (per-route median). This is a slow or loaded machine, and simulated CPU throttling multiplies that into TBT. Run-to-run spread is large (e.g. /services/ecommerce-websites/ TBT 442/521/1824). Inference: confirm on CI or an idle machine before changing code for TBT.

## Routes (median of 3)
| Route | Perf | A11y | BP | SEO | LCP ms | CLS | TBT ms | Script bytes | Perf runs | TBT runs | Failed assertions (best run) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| / | 0.83 | 1 | 1 | 1 | 1099 | 0.000 | 697 | 159747 | 0.83 / 0.76 / 0.96 | 697 / 1184 / 214 | TBT 214.42 |
| /services/ | 0.89 | 1 | 1 | 1 | 946 | 0.000 | 449 | 159747 | 0.87 / 0.89 / 0.89 | 536 / 436 / 449 | perf 0.89, TBT 436.4 |
| /services/website-design-and-development/ | 0.93 | 1 | 1 | 1 | 923 | 0.000 | 329 | 159747 | 0.7 / 0.98 / 0.93 | 5530 / 169 / 329 | pass |
| /services/seo/ | 0.96 | 1 | 1 | 1 | 924 | 0.000 | 234 | 159747 | 0.96 / 0.96 / 0.95 | 234 / 218 / 273 | TBT 217.99 |
| /services/pos-systems/ | 0.95 | 1 | 1 | 1 | 999 | 0.000 | 250 | 159747 | 0.95 / 0.99 / 0.89 | 250 / 144 / 446 | pass |
| /services/mobile-app-development/ | 0.87 | 1 | 1 | 1 | 936 | 0.000 | 535 | 159747 | 0.85 / 0.87 / 0.96 | 606 / 535 / 245 | TBT 244.92 |
| /services/ecommerce-websites/ | 0.87 | 1 | 1 | 1 | 947 | 0.000 | 521 | 159747 | 0.89 / 0.87 / 0.73 | 442 / 521 / 1824 | perf 0.89, TBT 442.15 |
| /services/custom-software/ | 0.86 | 1 | 1 | 1 | 935 | 0.000 | 574 | 159747 | 0.84 / 0.94 / 0.86 | 665 / 277 / 574 | perf 0.94, TBT 277.11 |
| /get-a-quote/ | 0.93 | 1 | 1 | 1 | 927 | 0.000 | 305 | 159747 | 0.94 / 0.92 / 0.93 | 288 / 341 / 305 | perf 0.94, TBT 287.52 |
| /about/ | 0.96 | 1 | 1 | 1 | 929 | 0.000 | 217 | 159747 | 0.96 / 0.96 / 0.99 | 217 / 239 / 116 | pass |
| /contact/ | 0.95 | 1 | 1 | 1 | 923 | 0.000 | 262 | 159747 | 0.98 / 0.93 / 0.95 | 160 / 333 / 262 | pass |
| /faq/ | 0.93 | 1 | 1 | 1 | 929 | 0.000 | 327 | 159747 | 0.93 / 0.96 / 0.88 | 327 / 236 / 475 | TBT 235.79 |
| /process/ | 0.89 | 1 | 1 | 1 | 923 | 0.000 | 436 | 159747 | 0.89 / 0.89 / 0.9 | 436 / 445 / 405 | perf 0.9, TBT 404.63 |
| /industries/ | 0.91 | 1 | 1 | 1 | 928 | 0.000 | 391 | 159747 | 0.88 / 0.91 / 0.93 | 491 / 391 / 329 | perf 0.93, TBT 329.43 |
| /industries/retail-shops/ | 0.96 | 1 | 1 | 1 | 926 | 0.000 | 231 | 159747 | 0.93 / 0.98 / 0.96 | 319 / 177 / 231 | pass |
| /industries/restaurants-and-cafes/ | 0.96 | 1 | 1 | 1 | 924 | 0.000 | 230 | 159747 | 0.94 / 0.96 / 0.96 | 300 / 230 / 212 | TBT 211.53 |
| /industries/travel-and-tourism/ | 0.95 | 1 | 1 | 1 | 923 | 0.000 | 260 | 159747 | 0.85 / 0.99 / 0.95 | 600 / 103 / 260 | pass |
| /industries/ecommerce-brands/ | 0.99 | 1 | 1 | 1 | 946 | 0.000 | 142 | 159747 | 0.99 / 0.96 / 0.99 | 142 / 211 / 112 | pass |
| /industries/corporates-and-smes/ | 0.96 | 1 | 1 | 1 | 950 | 0.000 | 212 | 159747 | 0.96 / 0.99 / 0.96 | 212 / 133 / 231 | pass |
| /insights/ | 0.94 | 1 | 1 | 1 | 952 | 0.000 | 280 | 159747 | 0.88 / 0.94 / 0.99 | 486 / 280 / 120 | pass |
| /work/ | 0.91 | 1 | 1 | 1 | 1188 | 0.000 | 387 | 159747 | 0.92 / 0.85 / 0.91 | 364 / 579 / 387 | perf 0.92, TBT 363.5 |

Script size is the same on every route: 159747 bytes (156 KB), 1021 bytes under the 160768 gate and above the ~150 KB page-code target (see the note in `lighthouserc.json`).

## LCP element (median-performance run)
| Route | LCP element text |
|---|---|
| / | Find your way forward. |
| /services/ | Everything your business needs online, from one team. |
| /services/website-design-and-development/ | A website you’re proud to share, fast, modern and easy to ru |
| /services/seo/ | Get found on Google, by the customers already looking. |
| /services/pos-systems/ | Bill in seconds, know your stock, and keep selling even when |
| /services/mobile-app-development/ | An app your customers understand on the first try. |
| /services/ecommerce-websites/ | Start selling online, without needing a tech team to run it. |
| /services/custom-software/ | Software built around how your team actually works. |
| /get-a-quote/ | Tell us where you want to go. |
| /about/ | A digital partner you can actually reach. |
| /contact/ | Let’s talk about your project. |
| /faq/ | The questions owners actually ask. |
| /process/ | A clear path from first chat to launch, and after. |
| /industries/ | Built for your line of work, not a one-size-fits-all templat |
| /industries/retail-shops/ | Sell faster at the counter, and get found before customers l |
| /industries/restaurants-and-cafes/ | Turn tables faster, take orders online, and fill more seats. |
| /industries/travel-and-tourism/ | Win direct bookings from travellers before an agency takes t |
| /industries/ecommerce-brands/ | An online store built to sell, fast, findable, and yours to  |
| /industries/corporates-and-smes/ | A professional website and software your business can rely o |
| /insights/ | Insights |
| /work/ | Real businesses, real results. |

## Opportunities and diagnostics (score < 0.9, routes affected)
- Reduce unused JavaScript (`unused-javascript`): 21/21
- Legacy JavaScript (`legacy-javascript-insight`): 21/21
- Network dependency tree (`network-dependency-tree-insight`): 21/21
- Render-blocking requests (`render-blocking-insight`): 21/21
- Minimize main-thread work (`mainthread-work-breakdown`): 7/21
- Reduce JavaScript execution time (`bootup-time`): 2/21
- Document request latency (`document-latency-insight`): 1/21

Per route:
- /: mainthread-work-breakdown (2.4 s); unused-javascript (Est savings of 30 KiB); document-latency-insight (Est savings of 700 ms); legacy-javascript-insight (Est savings of 14 KiB); network-dependency-tree-insight; render-blocking-insight (Est savings of 350 ms)
- /services/: unused-javascript (Est savings of 30 KiB); legacy-javascript-insight (Est savings of 14 KiB); network-dependency-tree-insight; render-blocking-insight (Est savings of 220 ms)
- /services/website-design-and-development/: unused-javascript (Est savings of 30 KiB); legacy-javascript-insight (Est savings of 14 KiB); network-dependency-tree-insight; render-blocking-insight (Est savings of 200 ms)
- /services/seo/: unused-javascript (Est savings of 30 KiB); legacy-javascript-insight (Est savings of 14 KiB); network-dependency-tree-insight; render-blocking-insight (Est savings of 220 ms)
- /services/pos-systems/: unused-javascript (Est savings of 30 KiB); legacy-javascript-insight (Est savings of 14 KiB); network-dependency-tree-insight; render-blocking-insight (Est savings of 170 ms)
- /services/mobile-app-development/: mainthread-work-breakdown (2.3 s); unused-javascript (Est savings of 30 KiB); legacy-javascript-insight (Est savings of 14 KiB); network-dependency-tree-insight; render-blocking-insight (Est savings of 170 ms)
- /services/ecommerce-websites/: mainthread-work-breakdown (2.6 s); bootup-time (1.3 s); unused-javascript (Est savings of 30 KiB); legacy-javascript-insight (Est savings of 14 KiB); network-dependency-tree-insight; render-blocking-insight (Est savings of 190 ms)
- /services/custom-software/: mainthread-work-breakdown (2.7 s); bootup-time (1.5 s); unused-javascript (Est savings of 30 KiB); legacy-javascript-insight (Est savings of 14 KiB); network-dependency-tree-insight; render-blocking-insight (Est savings of 140 ms)
- /get-a-quote/: unused-javascript (Est savings of 29 KiB); legacy-javascript-insight (Est savings of 14 KiB); network-dependency-tree-insight; render-blocking-insight (Est savings of 170 ms)
- /about/: unused-javascript (Est savings of 30 KiB); legacy-javascript-insight (Est savings of 14 KiB); network-dependency-tree-insight; render-blocking-insight (Est savings of 210 ms)
- /contact/: unused-javascript (Est savings of 29 KiB); legacy-javascript-insight (Est savings of 14 KiB); network-dependency-tree-insight; render-blocking-insight (Est savings of 160 ms)
- /faq/: unused-javascript (Est savings of 30 KiB); legacy-javascript-insight (Est savings of 14 KiB); network-dependency-tree-insight; render-blocking-insight (Est savings of 190 ms)
- /process/: mainthread-work-breakdown (2.1 s); unused-javascript (Est savings of 30 KiB); legacy-javascript-insight (Est savings of 14 KiB); network-dependency-tree-insight; render-blocking-insight (Est savings of 190 ms)
- /industries/: unused-javascript (Est savings of 30 KiB); legacy-javascript-insight (Est savings of 14 KiB); network-dependency-tree-insight; render-blocking-insight (Est savings of 190 ms)
- /industries/retail-shops/: unused-javascript (Est savings of 30 KiB); legacy-javascript-insight (Est savings of 14 KiB); network-dependency-tree-insight; render-blocking-insight (Est savings of 200 ms)
- /industries/restaurants-and-cafes/: unused-javascript (Est savings of 30 KiB); legacy-javascript-insight (Est savings of 14 KiB); network-dependency-tree-insight; render-blocking-insight (Est savings of 220 ms)
- /industries/travel-and-tourism/: unused-javascript (Est savings of 30 KiB); legacy-javascript-insight (Est savings of 14 KiB); network-dependency-tree-insight; render-blocking-insight (Est savings of 200 ms)
- /industries/ecommerce-brands/: unused-javascript (Est savings of 30 KiB); legacy-javascript-insight (Est savings of 14 KiB); network-dependency-tree-insight; render-blocking-insight (Est savings of 190 ms)
- /industries/corporates-and-smes/: unused-javascript (Est savings of 30 KiB); legacy-javascript-insight (Est savings of 14 KiB); network-dependency-tree-insight; render-blocking-insight (Est savings of 170 ms)
- /insights/: mainthread-work-breakdown (2.1 s); unused-javascript (Est savings of 30 KiB); legacy-javascript-insight (Est savings of 14 KiB); network-dependency-tree-insight; render-blocking-insight (Est savings of 220 ms)
- /work/: mainthread-work-breakdown (2.4 s); unused-javascript (Est savings of 30 KiB); legacy-javascript-insight (Est savings of 14 KiB); network-dependency-tree-insight; render-blocking-insight (Est savings of 60 ms)

## Report URLs (temporary public storage, median run)
- /: https://storage.googleapis.com/lighthouse-infrastructure.appspot.com/reports/1798261790041-33156.report.html
- /services/: https://storage.googleapis.com/lighthouse-infrastructure.appspot.com/reports/1798261791995-41748.report.html
- /services/website-design-and-development/: https://storage.googleapis.com/lighthouse-infrastructure.appspot.com/reports/1798261793898-47076.report.html
- /services/seo/: https://storage.googleapis.com/lighthouse-infrastructure.appspot.com/reports/1798261796100-56724.report.html
- /services/pos-systems/: https://storage.googleapis.com/lighthouse-infrastructure.appspot.com/reports/1798261798300-37795.report.html
- /services/mobile-app-development/: https://storage.googleapis.com/lighthouse-infrastructure.appspot.com/reports/1798261800306-95822.report.html
- /services/ecommerce-websites/: https://storage.googleapis.com/lighthouse-infrastructure.appspot.com/reports/1798261802405-45107.report.html
- /services/custom-software/: https://storage.googleapis.com/lighthouse-infrastructure.appspot.com/reports/1798261804399-40626.report.html
- /get-a-quote/: https://storage.googleapis.com/lighthouse-infrastructure.appspot.com/reports/1798261806392-78031.report.html
- /about/: https://storage.googleapis.com/lighthouse-infrastructure.appspot.com/reports/1798261808987-63668.report.html
- /contact/: https://storage.googleapis.com/lighthouse-infrastructure.appspot.com/reports/1798261811087-87737.report.html
- /faq/: https://storage.googleapis.com/lighthouse-infrastructure.appspot.com/reports/1798261813086-69417.report.html
- /process/: https://storage.googleapis.com/lighthouse-infrastructure.appspot.com/reports/1798261814898-57050.report.html
- /industries/: https://storage.googleapis.com/lighthouse-infrastructure.appspot.com/reports/1798261816699-60419.report.html
- /industries/retail-shops/: https://storage.googleapis.com/lighthouse-infrastructure.appspot.com/reports/1798261818785-71888.report.html
- /industries/restaurants-and-cafes/: https://storage.googleapis.com/lighthouse-infrastructure.appspot.com/reports/1798261820598-93819.report.html
- /industries/travel-and-tourism/: https://storage.googleapis.com/lighthouse-infrastructure.appspot.com/reports/1798261822487-96259.report.html
- /industries/ecommerce-brands/: https://storage.googleapis.com/lighthouse-infrastructure.appspot.com/reports/1798261824487-45811.report.html
- /industries/corporates-and-smes/: https://storage.googleapis.com/lighthouse-infrastructure.appspot.com/reports/1798261826401-25228.report.html
- /insights/: https://storage.googleapis.com/lighthouse-infrastructure.appspot.com/reports/1798261828083-74108.report.html
- /work/: https://storage.googleapis.com/lighthouse-infrastructure.appspot.com/reports/1798261830506-46253.report.html
