# Design preview — review round 2 (152.4)

Date: 2026-12-15. Branch: `design/preview`. Open it with `npx serve design-preview -l 3333`, then http://localhost:3333/.

**Animations off on your computer?** Windows' "Show animations in Windows" setting tells browsers you prefer reduced motion, and the preview respects that (no slideshow, no lid animation, the needle jumps instead of swinging). To review the animated version anyway, add `?motion=on` once, e.g. http://localhost:3333/?motion=on; it stays on for that tab. It is a preview-only switch and won't be on the real site. `/work?lids=again` replays the laptop lids.

## Your feedback this round

> "the ss of the compass i given, it seems bit exaggerated. make it less prominent. remove static north and try to use true north … add sample client quotes as testing. if its like a carousal, the better … everywhere we can use a carousal, use it like they go along a bent line (not visible) depicting compass's circular face … not just the first call is free. replace with some another thing … add breadcrumbs … third ss: no animation … add some animations, clicking sfx, scrolling sfx like a compass … navbar seems not having enough room … logo seems a bit small … remove: HEADING 000° N … make the needle move with the mouse hover … small little cute things [on hover]."

Plus, from the side chat: laptop lids that open on load and Our work paged 3 at a time; the missing pages and the services double header; a better problem picker; no button look on things that aren't buttons; the needle pointing straight at the cursor; only the top two-thirds of the compass above the strip; the quotes slideshow not playing.

## What changed

**Home hero**
- The compass is quieter: thinner rings and ticks in dark greys, a slimmer needle, smaller hub. "HEADING 000° N" is gone.
- Only its top two-thirds shows; the rest sinks behind the "Plain words / One team / A real person" strip. Heading, compass and strip fit the first screen on most laptops and phones (the compass shrinks a little on shorter screens).
- The red end points at your mouse from anywhere on the page, swings past a little and settles, always the short way round. When the mouse leaves or the compass scrolls away it returns to north. On phones with a compass sensor that is real (true) north; a "Point it at real north" button asks for sensor permission on iPhone. A finger works like the mouse while it touches the screen.
- The outer dial still turns as you scroll.

**Carousels on an invisible curve.** Phone examples (Home and Our work) and the new quotes ride an unseen circle like a compass face: side cards tilt and fade, drag/swipe, arrow keys, tick marks, a counter. No compass graphic.

**Sample client quotes.** Five quotes on Home, each labelled "Sample quote"; they are invented for layout testing only and must be replaced by real, confirmed quotes. They turn every 7 seconds with a red countdown ring on the Pause button; they hold while your mouse rests on a card, while you tab through them, or after Pause; Play turns to the next straight away.

**"Your first call is free" replaced** on Home by "Start with a conversation." with "Talk to us" and "How the first call works".

**Breadcrumbs** on every inner page: small and light, with a tiny compass icon for Home, centred under the header on dark heroes.

**Animation, sound and hover**
- Phone examples animate (keyboard typing, a card rising, a tap) when they come into view.
- Sections fade up gently as you scroll.
- Soft compass-like sounds: a click on taps, a light tick every so often as you scroll, ticks as carousels turn. A speaker button in the header turns sound off and remembers it.
- Small hover touches: the logo grows a touch, a dot appears under menu links, buttons lift 1 px, arrows nudge, tiles lift slightly and their photo zooms a little.

**Header.** Taller (68 px) with more room, logo 24 px (19 px on small phones).

**Our work.** Laptop lids open when you first see them. "Test sites" shows 3 at a time (2 on tablets, 1 on phones); Next/Previous close the lids, swap the sites and reopen. The 9 sites are well-known public websites used only as test content, each labelled "Test only. A public website, not our work" (list in `docs/design/photo-list.md`). They must be swapped for your sample-site list before 152.5.

**New pages** so no menu link is dead: Services (overview), Industries (5 sections), About (how we work, with placeholders for story, team and address), Insights (6 titled sample articles, "Not written yet"), FAQ (9 questions: 5 answered from our facts, 4 marked "Answer to come from Harsha").

**Service page.** One header only: the second bar now slides in as a slim row after you scroll past the hero, without its own "Talk to us". Gap and breadcrumb alignment fixed.

**Problem picker.** Clear steps ("1 Pick what sounds like you", "2 Here's where we'd start"), outlined choices that fill when picked, arrow keys move between them, a small needle turns to the chosen answer, "You said: …" repeats your choice. It opens with "No website, or an old one" picked so the answer is never empty. Two columns on phones.

**No fake buttons.** Things you can't click lost their pill look (labels, sample badges). The home industries list became real links to the Industries page.

## Checks run (through the auditor subagent)

| Check | Result |
| --- | --- |
| /unslop | **Degraded**: the skill couldn't load inside the subagent, so the auditor reviewed the code against its list by hand. Clean: no gradients, glows, glass, emoji or pulsing badges. |
| /impeccable audit (all 10 pages) and critique (home) | **Degraded**: no full playbook run, so these are the auditor's estimates. Audit about 15/20 (accessibility 3, performance 3, theming 3, responsive 3, anti-patterns 3). Critique of home about 32/40: the hero and the picker scored well; points lost for sound on by default, dim grey text and a lot of motion. |
| `npx impeccable detect` (files, `/` and `/work`) | 42 failures and 13 advisories. 3 were real and are fixed; the rest are false positives, listed below. |
| web-design-guidelines | **Degraded**: the same ground (focus, tap targets, ARIA, motion, forms) was covered by hand instead. |
| Playwright (10 pages × 390, 768, 1024, 1440, normal and reduced motion) | 0 console errors, 0 sideways scrolling, one H1 and one `<main>` per page, no duplicate ids, no unnamed links or buttons, no images without alt text. Worst CLS 0.056 (limit 0.1). With reduced motion: the quotes don't turn and there is no Pause button. |
| axe | Not run: it isn't installed, and installing it needs your OK. |

Fixed after the audit:
- Footer links were narrower than 44 px (SEO, About, FAQ, Terms). Now every footer link is at least 44 × 44 px.
- Problem-picker choices got about 15 px wider on hover, so a row could jump. The red dot now keeps its space and only scales in.
- The Services page jumped from H1 to H3. Its six service titles are now H2.

Detector and audit findings ignored, with reasons:
- `low-contrast` on `.stage .btn:hover`. The detector assumes white text on #D2D2D7, but the hovered button has dark text.
- `cramped-padding` on full-width sections, the hero-foot strip, checklist rows and the phone and laptop frames. These are full-width bands, rows and device frames whose spacing comes from the section around them.
- "Sound button has no name". It does: a hidden "Sound effects" label inside the button.
- "Needle moves under reduced motion". It jumps straight to your pointer with no swing. That follows your own hand movement rather than playing an animation.
- Small overshoot easing on hovers and laptop lids. It's deliberate for the "small cute" hover touches, and it overshoots only about 30%.
- `em-dash` in `fonts.html`. That's the 152.2 font specimen page, outside this review.
- "Phone number, email and WhatsApp can't be checked against `docs/content/facts.md`" (the file doesn't exist yet). Harsha confirmed these contacts in 152.3 (`docs/log.md`).

## What I didn't change, and why

- **Sound is on by default** (after your first tap, as browsers require). Many sites keep it off; tell me which you prefer.
- **"Free first call"** still appears on the first-call page, the footer and the service page. Only Home's section was replaced, as asked.
- **No FAQ rich-results code (FAQPage JSON-LD)** until the four missing answers are real.
- **`?motion=on`** is a review aid only; the real site will always follow the visitor's own setting.

## Questions for you

1. **Is it approved now?** If yes, say "approved" and we move to 152.5 (writing DESIGN.md). If not, tell me what still feels off.
2. **Sound:** on or off by default?
3. **Free first call:** keep the phrase on the first-call page, footer and service page, or change it everywhere?
4. **Service page second bar:** keep it as a slim row that appears after the hero, or drop it?
5. **Problem picker:** OK to open with "No website, or an old one" already picked?
6. **Sample sites:** send the list (name, industry, URL) to replace the 9 public test sites on Our work.
7. **Quotes:** send real, confirmed client quotes (name or role, business, town) to replace the samples.
8. **About and FAQ:** company story, team names/roles/photos, office address, and answers on timelines, hosting/domain, payments and updating an existing site.

## Notes

- 40 screenshots in `design-preview/screens/round-2/` (10 pages × 390, 768, 1024, 1440 px): no console errors, no sideways scrolling, one H1 each.
- Test-site screenshots were taken from the public sites with cookie banners declined; two candidates (W3C, Internet Archive) were dropped because one showed a bot check and the other loaded blank.
