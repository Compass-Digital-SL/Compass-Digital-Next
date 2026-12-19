# Compass Digital — Assets

Every image or file the site needs, with its status. **No stock or AI images** unless
Harsha says yes for a named spot. Real files Harsha gives go in `public/images/` with plain
names (logos stay in `public/brand/`).

Status key: ✅ have · ⏳ waiting on Harsha · ❔ to confirm

_Last updated: 2026-12-16 (step 154.1)._

---

## Logos / brand

| Asset | Where it goes | Status |
|-------|---------------|--------|
| Wordmark logo SVG (black + white) | `public/brand/logo-wordmark-black.svg`, `logo-wordmark-white.svg` — primary/highlighted spots | ✅ |
| Symbol-only mark SVG (black + white) | `public/brand/logo-mark-black.svg`, `logo-mark-white.svg` — secondary spots | ✅ |
| Favicon / app icons | app metadata | ⏳ |

_Rule: wordmark in primary places, symbol mark elsewhere (content.md)._

## Team photos

| Asset | Status |
|-------|--------|
| Photo + real name/role per team member | ⏳ — no real names/photos supplied; About stays placeholder until given |

## Office / work photos

| Asset | Status |
|-------|--------|
| Office or team-at-work photos | ⏳ — none supplied (business is remote; may be none) |

## Sample-site screenshots

Needed for the Work showcase (154.6 captures them with playwright-cli at 1440px & 390px,
saved as WebP). Live URLs confirmed by Harsha 2026-12-16:

**Canonical site list:** the "Clients & work" table in `docs/content/facts.md` (58 demo/
product sites + CeylonPrivé, confirmed Harsha 2026-12-19). Capture one screenshot per
published site at **1440px and 390px**, saved as **WebP** (~1200px wide, < 80 KB each)
where the content store keeps images. No live iframes, no images from other sites.

| Scope | Count | Screenshot status |
|-------|-------|-------------------|
| CeylonPrivé Travels (real client) | 1 | ⏳ still a draft; hero pending (case-study work) |
| Demo / product sites (facts.md table) | 58 | ✅ captured 2026-12-19 (154.7 Part B) — WebP ≤80 KB in `public/images/work/` |

_Part B note: hero screenshots are seeded as static WebP in `public/images/work/<slug>.webp`
(captured at 1440px, re-encoded to ~1200×750 WebP ≤80 KB) and referenced from each work
entry as `/images/work/<slug>.webp`. They live in `public/` (not the Keystatic image-field
directory `src/content/work/_hero`) because nothing currently serves `/content/*` — see the
NOW.md flag for 161._

_Note: `ratna-house-gems.vercel.app` was dropped (it is a Compass Digital sample-index
page, not a business site). Ratna House = `ratna-house-gems-jewellery.vercel.app`. More
URLs may come later._

## Files received this session

- None placed in `public/images/` yet. (WhatsApp screenshot shown in chat was a reference
  for the sample-site URLs above, not a site asset.)

---

## Waiting on Harsha

- Favicon / app-icon source.
- Real team names, roles and photos (About page).
- Any office/work photos (or confirm none).
- Any brand photography for service/industry pages (else no stock/AI without sign-off).
- Further sample-site URLs.
