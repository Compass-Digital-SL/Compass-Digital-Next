# Design preview — review round 1 (152.4)

Date: 2026-12-15. Branch: `design/preview`. Open it with `npx serve design-preview -l 3333`, then http://localhost:3333/ (on a phone on the same Wi-Fi, use the laptop's IP instead of localhost).

## Your feedback this round

> "this design looks too basic. i need something more premium. jst like aPPLE. i like oneplus design too. use sample images if needed for now. we can change them later. think about mobile responsdiveness too."

## What changed

**A new look, in the style of an Apple / OnePlus product page.** All five screens were rebuilt. Your words, services, contact details and placeholders are unchanged.
- Black "stage" sections take turns with white and light-grey (#F5F5F7) sections. The header bar is black on every page.
- Much bigger, tighter headlines (up to 96 px on desktop). The page body is still General Sans, 400 and 500 weights only (the unused 700 file is no longer loaded).
- Large rounded tiles (about 28 px corners) instead of thin ruled lists. On the home page the six services are a tile wall with a different size per service, not six identical cards.
- Pill buttons: white on black sections, black on white sections. Red is still only the needle and small dots. The "you are here" mark in the menu is now a small red dot, not a red underline.
- **Home:** a centred black hero with a 640 px compass. The needle still settles on North on load, and now the dial turns gently under the needle as you scroll, while the needle keeps pointing North. That is the one immersive moment; with reduced motion it doesn't move. Below it: three short promises (free first call, plain words, one team), then the problem picker (chips plus a large answer tile with a photo for each problem), the services tile wall, a full-width Sri Lankan market photo with the industries we work with, three phone examples, the client-quote placeholder, the free call steps on black, and three big contact tiles.
- **Website design page:** an Apple-style second bar under the header ("Website design", jump links, "Talk to us"). A black hero shows a laptop and phone with an example café site. Then "Is this for you?" tiles, "What you get" with a photo, "How it works" on black, and the price placeholder.
- **Our work:** the three sample-site placeholders now sit in laptop frames, plus "What it could look like on a phone".
- **Free first call** and **Contact:** the same new look; the form sits in a light tile with larger fields.

**Sample photos.** 13 free Unsplash photos stand in for real ones. Each shows a small "Sample photo" label. The list, sources and what to replace each with are in `docs/design/photo-list.md`. About 900 KB in total, WebP. The phone and laptop examples ("Your café", "Your hotel", "Your shop") are labelled "Example design, not a client site".

**Phones (mobile).** Checked at 390, 768, 1024 and 1440 px: no sideways scrolling anywhere, and no console errors.
- The phone menu is a full-screen black sheet with large links. Keyboard focus stays inside it, and Esc closes it.
- The problem chips wrap so all six are visible at once.
- Tiles stack into one column.
- The contact tiles are compact so the form isn't pushed far down.
- Every link and button is at least 44 px tall.
- The header "Talk to us" stays visible on small phones.

**Fixes from the checks (auditor):**
- The phone menu now traps focus.
- The sideways phone row can be reached and scrolled by keyboard.
- Fixed one broken figcaption tag.
- The email address no longer breaks mid-word.
- Footer and contact links are now 44 px.
- WhatsApp links say they open in a new tab (for screen readers).
- The form announces every field that needs fixing, not just the first.
- An invalid field no longer shifts by 1 px.
- Only the text of the answer tile is read aloud when it changes, not the photo.
- Hover now changes colour instead of growing.
- On the service page the header "Talk to us" hides because the second bar has one, so there aren't two side by side.

## Checks run (through the auditor subagent)

| Check | Result |
| --- | --- |
| /unslop (all 5 pages + CSS) | No slop signs (no gradients, glows, emoji, hype words). Polish applied: hover changes colour, not size. No edits were allowed in the subagent; it reviewed only. |
| /impeccable critique (home) | 28/36, "Good". Run **degraded**: the playbook wants two separate reviewer sub-agents, and the auditor can't start them. |
| /impeccable audit (all 5) | 17/20, "Good" (accessibility 3, performance 4, theming 3, responsive 4, integrity 3). |
| impeccable detect (files + URLs) | Only false positives, recorded below. General Sans was **not** flagged as overused, so no ignore is needed. |
| web-design-guidelines (skill, bundled rules) | Forms, headings, images, reduced motion, zoom: pass. Applied: focus rings also work in browsers without `:has`; dark scrollbars on black sections; the phone menu no longer scrolls the page behind it; touch handling; padding clear of phone notches; curly quotes; phone numbers don't wrap; the 400 font weight is preloaded; WhatsApp buttons say "on WhatsApp". Not applied (preview only, for the real build): a font fallback matched to General Sans's size, keeping the chosen problem in the URL. Ignored as not fitting the brand: Title Case headings. |
| Screenshots | 20 files in `design-preview/screens/round-1/` (5 pages × 390, 768, 1024, 1440 px). No console errors, no overflow. CLS 0.001. |

Detector findings ignored, with reasons:
- `cramped-padding` (32 hits, including the 27 from 152.3). These are full-width sections and hairline lists; the text sits inside the page container with 80–160 px of section padding.
- `low-contrast` hover on `.nav a:hover`. A false reading: the rule that actually applies gives black on white.
- `tight-leading` on the quote placeholder. It's 24–40 px display text, where tight leading is right.
- `em-dash` in `fonts.html`. That's the font specimen page from 152.2, outside this review.

## What I didn't change, and why

- **The direction changes the tools suggested.** They're listed below for you to decide, not applied.
- **Two "Talk to us" pills on the first home screen** (header and hero). This matches Apple and OnePlus pages, and both lead to the same place.
- **"HEADING 000° N" in small capitals.** It's the brand's heading readout (brand-story.md), so it stays as a deliberate signature.
- **Impeccable finish review and DESIGN.md.** Impeccable's own finish reviewer and documenter weren't run: DESIGN.md is step 152.5, after you approve.
- **Hard-coded colours inside the phone and laptop mock-ups.** They draw a white website screen in both themes, which is what a real site looks like.

## Questions for you

1. **Does this feel premium enough now?** If yes, say "approved" and we move to 152.5 (writing DESIGN.md). If not, tell me what still feels off: a section, the hero, the colours, the type size.
2. **Problem picker:** it opens with an empty answer tile ("Choose a problem above"). The tools suggest pre-selecting the first problem so the tile is never empty. Keep it empty, or pre-select one?
3. **Phone examples** appear on both Home and Our work. Keep them on both, or only on one?
4. **Menu:** Industries, About and Insights aren't built in the preview, so they lead to a "not in this preview" note. Keep all 5 items (as planned for the real site), or show only built pages in the preview?
5. **Website design page:** do you like the second bar under the header (Apple style, with its own "Talk to us")?
6. **Photos:** the sample photos are stock. Which of them can you replace with your own, and when? (The list is in `docs/design/photo-list.md`.)
7. Still open from 152.3: the free-call page copy ("what happens on the call") is a draft; please confirm it. I also still need the list of sample sites to show (name, industry, URL).

## Notes

- Playwright was installed into the project, as you agreed, so the audits could snapshot the pages. It added `package.json` and `pnpm-lock.yaml` at the repo root, with only `playwright` as a dev dependency. 153.1 (the Next.js setup) must merge into this package.json rather than overwrite it.
- PR #7 (152.3) had already been merged into main, so this round has a new PR from the same `design/preview` branch.
