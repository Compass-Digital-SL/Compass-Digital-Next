# Pre-launch QA (COMDIGIT-159.1)

Checked 2026-12-29 on `main` at `ce41771`, in two places:

- **Live** = <https://compass-digital-next.vercel.app> (the Vercel deployment of `main`)
- **Local** = a production build of the same commit

**Verdict: not ready to launch.** Six blockers are open. Step 159.3 (launch day) must not start until every box in the next section is ticked.

## Blockers

- [ ] **B1. An enquiry can be lost while the visitor sees "Thank you".** If sending fails and the visitor presses send again within a minute, the second try is treated as a duplicate: it shows success and sends nothing. Confirmed by running the form action twice (first `error`, then `success`). Cause: `src/lib/leads/guards.ts:41-49` remembers the enquiry before it has been delivered. _Code fix._
- [ ] **B2. Real enquiry delivery is not proven.** `docs/NOW.md` still lists the Resend account, key, domain and team inbox as outstanding. With no destination set, the form writes to the server log only and still tells the visitor it was sent (`src/lib/leads/dispatch.ts`, log fallback). I sent no test enquiry to the live site and did not read the Vercel settings. _Harsha: set up the destination, then follow `docs/launch/enquiry-test.md`. Code decision: production should show the WhatsApp / phone fallback when nothing is configured._
- [ ] **B3. `/privacy/`, `/terms/` and `/cookie-policy/` are 404.** They are linked in the footer of every page, and the enquiry form links to the privacy policy next to the consent box. All three are live, "keep" URLs on the old site (`docs/seo/url-map.csv`). [Screenshot](qa-screens/privacy-404-1440.jpg). _Harsha: approved text._
- [ ] **B4. Nobody can sign in to the content admin.** `/keystatic` loads, but GitHub sign-in on the live deployment answers 503. That matches the Keystatic production variables still listed as outstanding in `docs/NOW.md`. Sign-in, sign-out, publish, edit and unpublish therefore could not be tested on a deployment. _Harsha: env vars in Vercel, then re-test._
- [ ] **B5. Five more old URLs will become 404 at launch.** `/thank-you/`, `/work/ceylonprive-travels/` and the three draft insights. Each needs publishing or a redirect. _Harsha: decide which._
- [ ] **B6. "Real businesses, real results." heads a page of demo sites.** No client work or results are published on `/work/`, so the headline is not backed up (`docs/design/unslop/copy-questions.md`, items 38 and 39). _Harsha: new headline, or publish the CeylonPrivé study._

## Should fix before launch

- [ ] **S1.** After any form error (for example, consent not ticked) "What do you need?" is cleared, so the next try fails too. Reproduced. `src/components/ContactForm/ContactForm.tsx:242`
- [ ] **S2.** Submitting within 2.5 seconds of page load shows "Thank you" and sends nothing, even for an empty form. Meant for bots, but it can catch a person using autofill. `src/components/ContactForm/action.ts`
- [ ] **S3.** The footer is cramped at 768 px: links wrap and "Our process" runs into "Our work". [Screenshot](qa-screens/footer-768.jpg). `src/components/layout/shell.module.css:287`
- [ ] **S4.** On `/work/`, the "Demo site" badge covers the headline inside some thumbnails. [Screenshot](qa-screens/work-cards-1440.jpg)
- [ ] **S5.** On `/work/`, two captures are poor: VELOUR shows its age gate, and Horizon Lanka has a faded headline.
- [ ] **S6.** `/insights/` is in the main menu but says "No articles yet". [Screenshot](qa-screens/insights-empty-1440.jpg)
- [ ] **S7.** The menu button shrinks to 22 px wide on a 320 px screen. `src/components/layout/shell.module.css:143`

## Minor

- The live deployment opens **without a Vercel login**, although `docs/deploy.md` says protection is on. Its canonical tags and sitemap point at compassdigital.space. Decide whether it should be public before launch.
- Two retired features in the Permissions-Policy header (`browsing-topics`, `interest-cohort`) log a browser warning on every page. `next.config.ts:78-79`
- The content security policy allows `'unsafe-inline'` scripts.
- `/og?title=` draws any text on a branded image.
- `/styleguide/` is public (noindex, blocked in robots.txt, not linked).
- "Full SEO..." on the website design page reads like a note. `src/app/(site)/services/website-design-and-development/page.tsx:112`
- WhatsApp button wording differs on the home page ("Talk to us" and "Message us").
- The admin edit test fails because it clicks Create before the form is ready (3 of 3 runs here); saving works after a 250 ms pause. `e2e-admin/keystatic-edit.spec.ts:77`

## Checklist

| Check | Where | Result |
| --- | --- | --- |
| Lint, typecheck, build | Local | **Pass** |
| Unit tests | Local | **Pass**, 254 of 254 |
| Browser suite | Local | **Pass**, 141 passed, 1 skipped (needs a published insight) |
| Browser suite and smoke tests, except the 5 files that submit forms or need a preview secret | Live | **Pass**, except the draft-preview test, which needs the real preview secret; 1 skipped |
| Admin suite | Local | **Fail**, 2 of 3 passed (test timing, see Minor) |
| 21 sitemap pages and a 404 page at 390, 768, 1024 and 1440: status, overflow, broken images | Live and local | **Pass**, 88 of 88 loads |
| Console errors | Live and local | **Fail**, all from the missing legal pages (B3) |
| Screenshots reviewed by eye | Local | **Issues found** (S3 to S6). All pages at 390 and 1440; home, SEO, contact and insights at 768 and 1024; top of `/work/` only at 768 and 1024 |
| Axe, WCAG 2.2 AA tags, at 390 and 1440 | Live and local | **Pass**, 0 violations. Axe could not judge some home page contrast, so that needs a look by eye |
| Keyboard only: skip link, header, mobile menu, form errors | Local | **Pass**, focus always visible |
| Signature moment (hero compass) | Local | **Pass**. Decorative and pointer-only, nothing to reach by keyboard |
| Reduced motion | Local | **Pass** |
| Security headers | Live and local | **Pass**, see Minor for hardening |
| Secrets or source maps in the client bundle | Local | **Pass**, none found |
| Internal links | Local | **Fail**, 3 of 24 unique links are 404 (B3). All 33 in-page anchors work |
| External links | Local | **Not checked**: 62 of 63 are blocked by this environment's network |
| Old-URL redirects | Live and local | **Pass** for the redirect tests; 8 "keep" URLs are 404 (B3, B5) |
| 404 page | Live and local | **Pass** |
| WhatsApp, call and email buttons at 390 px | Local | **Pass**, right number and address, at least 44 px high |
| Admin is noindex and out of the sitemap | Live | **Pass** |
| No sample or draft content reachable | Local | **Pass** |
| Admin sign-in, publish, edit, unpublish | Live | **Blocked** (B4) |
| Test enquiry reaches the team | Live | **Blocked** (B2) |
| Web design guidelines review | Local | **Done**, findings above |
| Impeccable detector, 6 pages | Local | **Pass**, 0 new findings. Not run on the live URL |
| `/unslop` | - | **Not run**: the skill is not installed here. Three pages were compared by hand with the 155.1 notes |

Home page as deployed: [desktop](qa-screens/home-1440.jpg), [phone](qa-screens/home-390.jpg). Contact page: [phone](qa-screens/contact-390.jpg).

## Still to check by hand

- Tap WhatsApp, call and email on a real phone.
- Click through the external links on `/work/`.
- Re-run the blocked rows once B2 and B4 are done.

Detailed notes: `docs/reports/2026-12-29-qa-tests.md`, `-qa-screens.md`, `-qa-headers-links.md` and `-qa-design.md`. The tests note was written before the browser suite was re-run with the right build flag, so its 3 enquiry failures are out of date. The full set of 88 screenshots (16 MB) was not committed.
