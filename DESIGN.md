# DESIGN.md — Compass Digital

The approved design, recorded from the design preview (`design-preview/`) after 152.4 round 2 was **approved by Harsha (2026-12-15)**. This file records decisions; it invents nothing. Every value here is taken from `design-preview/css/site.css` and `design-preview/js/site.js`; where the preview left something undecided it is listed under `## Open`, not guessed.

Source of truth for values: `design-preview/css/site.css` (`:root` tokens). Brand and voice: `docs/design/brand-story.md`. Font and licence: `docs/design/fonts.md`. Product facts: `PRODUCT.md`. The preview was drafted through `/impeccable init|shape` (see `PRODUCT.md`); this document follows the headings the 152.5 step requires so later tasks can read one part at a time.

## Quick reference

- **Colours:** black `#000000` (ink), white `#FFFFFF` (bg), red `#FF0000` (accent — needle and small marks only, never text). Greys: `#6E6E73`, `#A1A1A6`, `#86868B`, `#F5F5F7`, `#E8E8ED`, `#D2D2D7`, `#3A3A3C`, `#1D1D1F`, `#161617`.
- **Font:** General Sans, self-hosted woff2, weights 400 / 500 (300 & 700 reserved — see Typography). Headings use 500.
- **Type scale (clamped):** hero `3–6rem`, h2 `2.25–4.5rem`, h3 `1.625–2.5rem`, h4 `1.25–1.5rem`, lead `1.1875–1.625rem`, body `1.0625rem`, small `.875rem`, tiny `.75rem`.
- **Spacing (8px base):** 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 px; section `80–160px`; gutter `20–48px`; max width `1280px`, narrow `820px`.
- **Radius:** tile `20–30px`, small `14px`, pill `999px`.
- **Motion:** one house easing `cubic-bezier(.16,1,.3,1)`; everything respects `prefers-reduced-motion`; no layout shift from motion.

## Theme

Mostly minimalist, generous white space, Apple-/OnePlus-quality product-launch feel; partly immersive only where this file names it (see `## Motion`). The page alternates **light sections on white** and **dark "stage" sections on black**, like product-launch pages. Our own colours, font and compass stay; we borrow structure and rhythm, never another site's palette, fonts or photos.

Two colour stages exist regardless of the visitor's OS theme:
- **Light stage** — default page surface (white).
- **Black stage** (`.stage`) — a section forced to the dark palette (home hero, dark bands). Fixed black in both OS themes.

The **header follows the colour theme** (light in Light, black in Dark) — it is not a fixed stage. It is built from the stage tokens, but `.header` repoints those tokens to the themed surface tokens, so the bar, its mobile panel, the switcher popover, the CTA and the auto logo all track the theme. The home hero and dark bands remain fixed black.

A full **dark theme** also exists via `@media (prefers-color-scheme:dark)`: white pages become black, ink becomes `#F5F5F7`. The site respects the visitor's OS light/dark setting.

**Theme switcher.** The header carries a three-way control — **System / Light / Dark** — letting the visitor override their OS setting. The choice is written to `data-theme` on `<html>` (absent = System) and persisted in `localStorage` (`cd-theme`). An inline script in the document head applies the stored choice before first paint, so there is no flash. Light and Dark here mean the **page surface** and the **header**; the fixed `.stage` sections (home hero, dark bands) stay black in every theme — the switcher never recolours them. Choosing Light forces the light surface even when the OS is dark, and Dark forces the dark surface even when the OS is light; System follows `prefers-color-scheme`.

No gradients, glows, glassmorphism, emoji icons, stock 3D blobs or template sections.

## Colours

Defined as CSS variables in `src/styles/tokens.css` (preview: `:root` in `site.css`). Each role lists its contrast where it carries text.

### Light stage (default)
| Role | Var | Value | Notes / contrast |
| --- | --- | --- | --- |
| Background | `--bg` | `#FFFFFF` | |
| Ink (primary text) | `--ink` | `#000000` | 21:1 on white |
| Secondary text | `--ink-2` | `#6E6E73` | 5.1:1 on white; 4.6:1 on `--tile` (AA) |
| Tile / quiet section | `--tile` | `#F5F5F7` | surface, not text |
| Tile hover / chip border | `--tile-2` | `#E8E8ED` | surface |
| Rule / divider | `--rule` | `#D2D2D7` | 1px lines |
| Focus ring | `--focus` | `#0A0A0A` | |

### Black stage (fixed in both themes)
| Role | Var | Value | Notes / contrast |
| --- | --- | --- | --- |
| Stage background | `--stage` | `#000000` | |
| Stage tile | `--stage-tile` | `#161617` | surface |
| Stage ink | `--stage-ink` | `#F5F5F7` | ~19:1 on black |
| Stage secondary | `--stage-ink-2` | `#A1A1A6` | 7.9:1 on black (AA) |
| Stage rule | `--stage-rule` | `#3A3A3C` | lines only |

Other greys in use: `#86868B` (compass major ticks, nav hover dot), `#1D1D1F` (compass inner ring, hero-foot top border), `#48484A` (laptop base highlight). Nav links on the black header use `#D2D2D7`, brightening to `#fff` on hover/current (decorative/secondary, large enough).

### Accent
| Role | Var | Value | Rule |
| --- | --- | --- | --- |
| Accent | `--accent` | `#FF0000` | **Needle, dots, countdown ring, caret, selection highlight only. Never used for text or large fills.** Red on white is ~4:1, so it is never relied on for readable text. |

**Accent presets.** The header lets the visitor pick the accent from a small, fixed set. The choice sets `data-accent` on `<html>` (absent = red), persisted in `localStorage` (`cd-accent`) and applied by the same pre-paint inline script. Because the accent is only ever the needle/dots/ring/caret/selection (never text or large fills), each preset is a single hue with no contrast requirement. The set:

| `data-accent` | Name | Value |
| --- | --- | --- |
| *(none)* / `red` | Compass Red (default) | `#FF0000` |
| `blue` | Ocean Blue | `#0A84FF` |
| `green` | Forest Green | `#30D158` |
| `orange` | Sunset Orange | `#FF9F0A` |

Presets override `--accent` only; they add no new tokens and change nothing else. The single-accent rule still holds — one accent at a time, used only for the marks listed above.

## Typography

**Font:** General Sans (Fontshare, ITF Free Font License — self-host, do not redistribute the files). Self-hosted woff2, no Google Fonts. Latin only; no Sinhala/Tamil (pair a Noto face later if needed). Full note: `docs/design/fonts.md`.

**Weights.** The approved preview ships **400 (body) and 500 (headings, buttons, labels)** — these are the two faces loaded and preloaded. The wordmark's light "digital" (300) and a 700 are available in the family and reserved for the wordmark/future use; the preview's wordmark is supplied as an SVG logo file, so 300 is not loaded as a webfont. **For 152.6, load only the weights a page actually uses** (400, 500; add 300/700 only if a built page needs them). woff2 ≈ 66 KB for 400/500/700.

Font stack: `"General Sans", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`.

Headings use `font-weight:500`, `letter-spacing:-.025em` base, `text-wrap:balance`. Body `font-weight:400`, `line-height:1.5`, `text-wrap:pretty`, `font-variant-numeric:tabular-nums`.

**Scale** (all `clamp(min, fluid, max)` except fixed sizes):
| Token | Value | line-height | letter-spacing |
| --- | --- | --- | --- |
| `--fs-hero` | `clamp(3rem,1.1rem + 8.2vw,6rem)` | 1.02 | -.045em |
| `--fs-h2` | `clamp(2.25rem,1.3rem + 4vw,4.5rem)` | 1.04 | -.04em |
| `--fs-h3` | `clamp(1.625rem,1.25rem + 1.4vw,2.5rem)` | 1.1 | -.03em |
| `--fs-h4` | `clamp(1.25rem,1.1rem + .5vw,1.5rem)` | 1.2 | -.015em |
| `--fs-lead` | `clamp(1.1875rem,1rem + .8vw,1.625rem)` | 1.38 | -.01em (colour `--ink-2`, max-width 38ch) |
| `--fs-body` | `1.0625rem` (fixed) | 1.5 | — |
| `--fs-small` | `.875rem` (fixed) | 1.45 | — |
| `--fs-tiny` | `.75rem` (fixed) | — | — |

One `<h1>` per page.

## Spacing and grid

**8px base scale** (`--s1`…`--s10`): 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 px.

- `--section` vertical rhythm: `clamp(80px,3rem + 7vw,160px)`; tight variant ×0.6.
- `--gutter` (page inline padding): `clamp(20px,4vw,48px)`; honours `env(safe-area-inset-*)`.
- `--max` content width: `1280px`; `--narrow` (heads, prose): `820px`.
- `.wrap` = `max-width: calc(--max + 2×--gutter)`, centred, gutter padding.

**Grids.** 12-column tile wall (`.tiles`), gap `clamp(12px,1.2vw,20px)`; tiles span 4/5/6/7/12. 3-up grids for steps, ways, posts, team, sites (collapse to 2-up at ≤1023px, 1-up at ≤639–767px).

**Breakpoints** (max-width queries in the preview): `1023px` (tablet / mobile nav), `767px` (phone), `639px`, `559px`, `479px`, `419px` (small phones). Header mobile menu appears ≤1023px. Review targets: 390, 768, 1024, 1440 px.

## Radii and shadows

- `--r-tile`: `clamp(20px,1rem + 1vw,30px)` — tiles, cards, media, forms.
- `--r-sm`: `14px` — inputs, small result cards.
- `--pill`: `999px` — buttons, chips, tags.
- `--nav-h`: `68px` (sticky header height).

**Shadows are almost absent** (flat, minimalist). The only shadows: the phone mockup frame (`0 1px 0 1px #2C2C2E, 0 30px 60px -30px rgba(0,0,0,.45)`) and the laptop base inset. No shadows on content tiles, buttons or cards — depth comes from the black/white stage contrast, not elevation.

## Components

Built in the preview; 152.7 builds the real React set in `src/components/ui/`.

- **Buttons** `.btn`: pill, min-height 48px (`--btn--sm` 44px), weight 500, `1.0625rem`. Primary = ink fill, bg text; on `.stage` = white fill, black text. `.btn--ghost` = transparent, 1px ink border. Hover lifts 1px + darkens; active `scale(.98)`. Optional red `.dot`.
- **Text link / "more"** `.more`: inline, 44px min, chevron that nudges 3px on hover; underline on hover. Links are `<a>`/`<Link>`, **never buttons that look like buttons**; non-clickable things (labels, sample badges) must not wear the pill look.
- **Chips** `.chip` (radio group): pill, outlined, fill when `aria-checked`; red dot keeps its space (scale-in only, no width jump); arrow keys move selection. On phones a 2-col grid with `--r-sm`.
- **Tiles** `.tile`: rounded surface on `--tile` (or `--tile--dark` black); variants tall/split/media; whole tile clickable via `.more::after` overlay; lift 4px + photo `scale(1.04)` on hover.
- **Cards:** quote card `.qcard` (white, large quote, avatar initial, caption + "Sample quote" badge); post card `.post`; site card `.site` (laptop mock + "Test only" badge).
- **Device mockups:** `.phone` (9/19, notch), `.laptop` (16/10 lid + base). Used to show sample screens; not chrome for real content.
- **Forms** `.form` / `.field`: label (500, `.9375rem`), input/textarea/select min-height 56px, `--r-sm`, 1px `--tile-2` border, red caret, `aria-invalid` → ink border + inset ring, `.error` reveals via sibling selector, `.hint` text. Custom select chevron (inline SVG).
- **Header** `.site-header`: sticky, black stage, 68px, wordmark 24px (19px ≤419px), ≤5 nav items + one "Talk to us" button; mobile hamburger ≤1023px opens a full-screen panel with staggered items. Current page marked with a red dot (`aria-current="page"`).
- **Local (product) nav** `.local-nav`: on inner/service pages; the service sub-link bar **slides in as a slim floating row after the hero scrolls past**, with no second "Talk to us" (one header only).
- **Breadcrumbs** `.crumbs`: small, light, on every inner page; a tiny compass icon marks Home; centred under the header on dark heroes; `aria-current="page"` on the last crumb.
- **Footer** `.site-footer`: on `--tile`; brand + link columns; every link ≥44×44px.
- **Sample / test labels** `.tag`, `.badge--sample`, `.badge--test`: see `## Imagery`.

Every interactive component: visible focus (`:focus-visible` 2px outline, white on stages), ≥44px tap target, full keyboard operation, no layout shift.

## Motion

One house easing: **`--ease: cubic-bezier(.16,1,.3,1)`**. Hover micro-interactions and the laptop lid use a gentle overshoot (`cubic-bezier(.34,1.32–1.45,.64,1)`), deliberately ~30% overshoot for the "small cute" touches. **All motion is gated on `prefers-reduced-motion`** (a preview-only `?motion=on` / `.force-motion` override exists for review and will NOT ship). No motion causes layout shift (worst measured CLS 0.056, limit 0.1).

**The one restrained immersive moment — the hero compass (home only):**
- A compass whose **red needle points at the visitor's pointer** from anywhere on the page, swings past a little and settles, always the short way round (spring model, stiffness `K=30`, ~0.9 Hz, in `site.js`).
- When the pointer leaves or the compass scrolls out of view, the needle **returns to north**.
- On touch devices with an orientation sensor it points at **real (true) north**; a "Point it at real north" button requests sensor permission (iOS). A finger acts like the pointer while touching.
- The outer dial (`.bezel`) rotates slowly as the hero scrolls.
- Only the **top two-thirds** of the compass shows; the lower third sinks behind the hero-foot strip. Compass shrinks on shorter screens; no layout shift.
- **Reduced motion:** the needle jumps straight to the angle (follows the hand, no swing); no dial spin.

**Other motion:**
- **Arc carousels** (`.arc`): cards ride an invisible circle like a compass face — side cards tilt and fade; drag/swipe, arrow keys, tick marks, a counter. Used for phone examples (home, work) and the quotes. Transform transition `.9s --ease`.
- **Quotes auto-turn:** every **7s** (`--arc-auto`, default 7000ms) with a red countdown ring on the Pause button; pauses on hover over a card, on keyboard focus within, and on Pause; Play advances immediately. Reduced motion: no auto-turn, no Pause button.
- **Scroll reveal** (`.rv`): sections fade up `28px`, `opacity .9s / translate 1.1s`, one-shot; disabled under reduced motion.
- **Laptop lids** (Our work / service hero): fold up on first view, then close + reopen when paging sites (`Our work` shows 3 at a time, 2 tablet, 1 phone). Lid transition `.9s`/`.42s` with overshoot.
- **Hover touches:** wordmark `scale(1.03)`; dot under nav links (≥1024px); buttons lift 1px, red dot "ping"; tile lift + photo zoom; step lift; "ways" icon wiggle; footer links shift 2px; chevrons nudge.
- **Sound (preview feature):** soft compass-like click on taps, light ticks on scroll and carousel turns; a header speaker button toggles it and remembers the choice (`localStorage`). Web-Audio generated, after first user gesture. **On by default in the preview — default for the real site is Open (see below).**

## Imagery

- Real photos only where confirmed; otherwise a neutral grey placeholder (`.ph` / `.photo` on `--tile`) labelling what photo goes there. Every needed photo is listed in `docs/design/photo-list.md`. **No stock people, no AI-generated images** unless Harsha says so.
- Use `next/image` in the build; the preview uses `.webp` samples.
- **Sample-site label rule:** sample/showcase landing pages are shown as **screenshots, never live embeds**, each clearly labelled. Preview wording: work screenshots carry a `.tag`; the current "Our work" items are **public websites used only as test content**, each labelled **"Test only. A public website, not our work"** (`.badge--test`) and **must be replaced by a confirmed sample-site list before launch**. Real sample work, once supplied, is labelled **"Sample site"**.
- **Home page exception (owner decision, 2026-12-30):** the home previews carry no "Demo site" tag; the section intro says in words that we built the sites to show what's possible, and never calls them clients. Each preview shows a desktop and a phone screen. The Work page keeps its labels.
- **Sample quotes** carry a **"Sample quote"** badge; they are invented for layout only and must be replaced by real, confirmed quotes.

## Navigation

- **Top nav (≤6 items + one action):** Services, Industries, Our work, About, Insights — plus the **"Talk to us"** button. One clear action per page: "Talk to us" → contact options and the free 30-minute first call.
- **Mobile** (≤1023px): hamburger → full-screen panel; "Talk to us" repeated inside.
- **Current page:** red dot via `aria-current="page"`.
- **Inner pages:** breadcrumbs under the header; service pages get a slim floating local-nav row after the hero (one header only, no second CTA).
- **Footer:** Services (6), Company (About, Our process, Our work), More (Insights, FAQ), Contact (Contact, Free first call, phone, email), legal (Privacy, Terms, Cookies).
- **Confirmed contact (Harsha, 2026-12-14):** phone & WhatsApp **+94 76 365 1998**; email **info@compassdigital.space**. Address not confirmed.

## Voice

From `docs/design/brand-story.md`. **Idea:** *True north* — the steady hand on the compass that points a lost business to one clear direction, in plain language. Kept line: "Find your way forward." Tone: plain, calm, confident; talk to a busy shop owner, not a developer; lead with the customer's problem; the compass idea is a quiet thread, never a theme park.

Do: short plain sentences; say what we do and what it costs; lead with the customer's problem; sound steady and reassuring; use the compass/heading idea lightly.
Don't: jargon or dev-speak; over-promise, hype or hide price; lead with our features/stack; sound urgent or pushy; turn navigation into a gimmick.

**Words to avoid:** unlock, elevate, seamless, "in today's digital landscape", leverage, synergy, revolutionary, game-changer, cutting-edge, "take it to the next level", "digital desert".

## Do and don't

**Do**
- Use only the tokens above (colours, type, spacing, radii, motion).
- Keep red for the needle and tiny marks; keep text black/grey on white (or `#F5F5F7`/`#A1A1A6` on black).
- Alternate light and black-stage sections for rhythm; keep generous white space.
- Give every interactive element visible focus, ≥44px target, keyboard support, and a reduced-motion fallback.
- Label every sample/placeholder clearly.

**Don't**
- No gradients, glows, glassmorphism, emoji icons, stock 3D blobs or template sections.
- No red text or large red fills; no second colour.
- No fake buttons on non-clickable things; links are `<a>`.
- No motion that shifts layout; no auto-playing motion/sound that ignores `prefers-reduced-motion`.
- Never redraw the logo; never invent facts, quotes, prices, team or photos.

## Open

Decisions the preview did not settle — resolve with Harsha; do not invent:

1. **Sound default** for the real site: on or off. (Preview is on after first gesture; brand-story leans calm. Recommend **off by default** with the header toggle.)
2. **"Free first call" phrasing:** keep "Your first call is free" on the first-call page, footer and service page (home already changed to "Start with a conversation"), or change everywhere.
3. **Hero focal motion (trial):** a single authored entrance on the home hero — headline, sub-copy and actions rise in in a short capped cascade and the compass settles up to "true north". One focal moment, not section reveals (impeccable guidance). Pure CSS, transform/opacity only (no layout shift), and nothing runs under `prefers-reduced-motion: reduce`. It is **deliberately isolated for easy removal**: one file `src/styles/hero-motion.css`, one `@import` in `src/app/globals.css`, and the `cd-hero-*` classes on the hero in `src/app/(site)/page.tsx` — removal steps are in the file header. **Decide:** keep it, or drop it (one commit).
3. **Service page second bar:** keep the slim floating local-nav row after the hero, or drop it.
4. **Problem picker default:** OK to open with "No website, or an old one" pre-selected.
5. **Sample-site list** (name, industry, URL) to replace the 9 public test sites on Our work.
6. **Real client quotes** (name/role, business, town) to replace the 5 sample quotes.
7. **About & FAQ content:** company story, team names/roles/photos, office **address**, and answers on timelines, hosting/domain, payments, updating an existing site. FAQPage JSON-LD only once the four missing answers are real.
8. **Real LKR prices** (none shown yet).
9. **Font weights 300/700:** load only if a built page needs them (wordmark is an SVG).
10. **`docs/content/facts.md`** does not exist yet; create it before pages assert any fact.
11. **Dark-theme QA:** the dark theme is defined but was reviewed mainly on the light + black-stage pages; confirm on real pages in 152.6+.
