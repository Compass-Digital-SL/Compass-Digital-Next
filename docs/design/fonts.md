# Fonts — shortlist for the new site

We can't self-host Apple's **SF Pro** or Microsoft's **Segoe UI** on a public site under their licences (confirmed: SF Pro is licensed for Apple platforms only; Segoe UI ships with Windows/Office and isn't licensed for web embedding). So we pick a licensed font that feels as calm and premium, and self-host the woff2 (no Google Fonts CDN).

All files are already downloaded to `design-preview/fonts/<font>/`. Preview page: `design-preview/fonts.html`.

## Licence check (every candidate, official source)

| Font | Licence | Self-host on commercial site? | Source |
| --- | --- | --- | --- |
| Geist | SIL OFL 1.1 | Yes | https://github.com/vercel/geist-font |
| Inter | SIL OFL 1.1 | Yes | https://github.com/rsms/inter |
| Manrope | SIL OFL 1.1 | Yes | https://github.com/sharanda-m/manrope |
| Instrument Sans | SIL OFL 1.1 | Yes | https://github.com/Instrument/instrument-sans |
| Hanken Grotesk | SIL OFL 1.1 | Yes | https://github.com/marcologous/hanken-grotesk |
| Onest *(added)* | SIL OFL 1.1 | Yes | https://github.com/simpals/onest |
| Schibsted Grotesk *(added)* | SIL OFL 1.1 | Yes | https://github.com/schibsted/grotesk |
| Satoshi | ITF Free Font License | Yes — but don't redistribute the files | https://www.fontshare.com/fonts/satoshi |
| General Sans | ITF Free Font License | Yes — but don't redistribute the files | https://www.fontshare.com/fonts/general-sans |

- **OFL 1.1** allows free use, self-hosting and modification on a commercial website; the only catch is you can't sell the font on its own or use a reserved font name on a modified copy.
- **ITF Free Font License** (Fontshare) is free for commercial use and self-hosting, but is stricter about redistribution — fine to serve on our own site; don't bundle or re-share the font files as a download.
- No candidate was dropped for licence reasons — all nine clear self-hosting. Two were added by me: **Onest** (closest OFL font to SF Pro's feel) and **Schibsted Grotesk** (premium editorial grotesque).

## Per-font notes (weights, size, scripts, pairing)

woff2 size = total for the 400 / 500 / 700 we'd ship (Latin subset where the source provides one). None of these cover **Sinhala or Tamil** — keywords.md currently names no Sinhala need, so Latin only is fine; if Sinhala/Tamil is added later we'd pair a Noto Sans Sinhala/Tamil face.

| Font | Weights we'd use | woff2 (400/500/700) | Scripts | Pairs with wordmark |
| --- | --- | --- | --- | --- |
| Geist | 300/400/500/700 | ≈101 KB | Latin | Clean, but reads "developer tool"; heaviest |
| Inter | 300/400/500/700 | ≈71 KB | Latin | Fine, but Impeccable flags it as overused |
| Manrope | 300/400/500/700 | ≈42 KB | Latin | Friendly rounds; suit the geometric "N" mark |
| Instrument Sans | 400/500/700 (no 300) | ≈50 KB | Latin | Condensed; confident headlines |
| Hanken Grotesk | 300/400/500/700 | ≈40 KB | Latin | Warm neutral, very close to Segoe UI |
| Onest | 300/400/500/700 | ≈45 KB | Latin | Humanist, closest to SF Pro |
| Schibsted Grotesk | 400/500/700 (no 300) | ≈73 KB | Latin | More "designed"; strong headlines |
| Satoshi | 300/400/500/700 | ≈75 KB (not subset) | Latin | Popular premium grotesque; ITF caveat |
| General Sans | 300/400/500/700 | ≈66 KB | Latin | Quiet, neutral, Segoe-like; ITF caveat |

## Shortlist (3–4) and recommendation

1. **Onest** — *recommended.* OFL, ≈45 KB, humanist sans designed to sit close to SF Pro: calm, readable, premium, no licence caveat, has a true 300 for the "digital" light wordmark. Best match for the Apple-like feel you want.
2. **Hanken Grotesk** — close runner-up. OFL, lightest (≈40 KB), warm neutral grotesque nearest to the current Segoe UI wordmark; safest "it just looks right" pick.
3. **General Sans** — neutral and Segoe-like, but ITF licence (no redistribution) and ≈66 KB, so only if you prefer its exact shapes over Onest/Hanken.
4. **Manrope** — if we want a slightly friendlier, rounder tone to echo the compass "N" mark; very light (≈42 KB).

**Dropped from the shortlist:** Geist (too technical, heaviest), Inter (overused per Impeccable), Instrument Sans & Schibsted Grotesk (no 300 for the light wordmark; more stylised), Satoshi (ITF caveat + larger, non-subset files).

The system-ui zero-download stack (SF on Apple, Segoe UI on Windows, Roboto on Android) is on the preview as option 10 — fastest (0 KB) but looks different on every device, so it's a fallback, not the brand font.

## Decision

**Chosen: General Sans** (Harsha, 2026-12-14) — https://www.fontshare.com/fonts/general-sans

- Licence: Fontshare **ITF Free Font License** — free to use and self-host on our commercial site; **do not redistribute the font files** as a standalone download.
- Weights available/used: 300 / 400 / 500 / 700 (300 for the light "digital" wordmark, 400 body, 500/700 headings & buttons). woff2 ≈ 66 KB for 400/500/700.
- Scripts: Latin only — no Sinhala/Tamil (none needed per keywords.md; pair a Noto face later if that changes).
- Source files already self-hosted at `design-preview/fonts/general-sans/*.woff2`.
- For 152.6: load with `next/font/local` (self-hosted woff2, only these weights, `font-display: swap`, size-adjusted fallback). Not via Google Fonts — General Sans isn't on Google Fonts.
