# 155.1 Unslop — copy & fact decisions for Harsha

The unslop pass found some items that change **wording, facts, or need real
images**. Per the project rules I don't change approved copy or invent facts, so
these are collected here for your decision. Visual/CSS/layout bugs are fixed
directly on the `polish/unslop` branch (not listed here).

Tick or edit each; I'll apply your decisions in a follow-up pass.

## Home page (`src/app/(site)/page.tsx`, copy in `docs/content/pages/home.md`)

1. **"Our work" intro reads like an internal note.** Current: *"A look at what we
   have built — real client work and demo sites that show what we can do. Demo
   sites are labelled "Demo site"; see Work."* Suggested: *"A look at what we
   have built — real client work and demo sites that show what we can do. Demo
   sites are clearly labelled."* → Approve / edit?

2. **"Our work" section shows no work** — just a heading, a sentence and a
   button. Options: (a) add 1–3 real labelled screenshots from
   `public/images/work/` ("Real client" / "Demo site"), or (b) leave as a
   signpost. If (a), which projects' images may I use? (I won't invent any.)

3. **Fifth "why" reason has an empty body** ("We reply within one working day."
   with no supporting line) and sits alone in the grid. Options: (a) give it a
   one-line body, (b) move it to sit beside the closing call-to-action, or (c)
   drop it. Which?

4. **"one team" repeats** in the hero sub-line, the hero foot, the services
   intro and the first reason. Suggest keeping it in the hero + one other spot
   and rewording the rest (e.g. hero-foot item → "Fixed quotes, no surprises").
   → OK to reword? Any you want kept?

5. **"We build for the trades we know well."** — "trades we know well" is an
   experience claim not backed by `docs/content/facts.md`. Replace with a
   neutral line (e.g. *"Pick your kind of business."*)? Or is there a fact that
   backs it?

## Services index (`src/app/(site)/services/page.tsx`, copy in `docs/content/pages/services.md`)

6. **Each service card names the service twice** (heading "SEO", then link
   "SEO →"). Same pattern on the homepage. I'd like to make the whole card a
   single clickable tile (DESIGN.md's `.more::after` stretched-link pattern) and
   drop the repeated visible label, keeping an accessible name like "Learn about
   SEO". OK to apply this on home + services (and the other card grids)?

7. **"We reply within one working day."** is the only "why" reason with no body
   line, so it looks unfinished beside the other three (same as the homepage).
   Add a body line, move it, or leave it?

8. **Digit vs word:** the hero says "6 services, one point of contact." while the
   H2 says "The six services". Pick one form (prefer spelling out "six"?).

## Website Design & Development service page (`.../services/website-design-and-development/page.tsx`)

9. **H1 is a long comma chain** (wraps to ~4 lines at 390px). Shorten? Needs your
   wording (approved copy in `docs/content/pages/`).
10. **"...know the local market well here in Sri Lanka and Colombo"** reads
    awkwardly and the "know the market well" claim isn't in `facts.md`. Reword /
    confirm the claim?
11. **No real visual** — the copy deck asks for screenshots of recent builds.
    Needs approved, labelled images (none invented).

## Site-wide structure question (DESIGN.md)

- **Breadcrumbs + local section nav on service pages:** DESIGN.md asks for these
  on service pages; a source search found none (only JSON-LD breadcrumb data, no
  visible UI). Build them? This is a new component, so flagging rather than
  inventing one mid-unslop.

## POS systems service page (`.../services/pos-systems/page.tsx`)

12. **H1 runs 6 lines at 390px** (3 at 1440). Shorten? Needs your wording.
13. **"examples in Sri Lankan rupees"** is promised but the page shows none.
    Add real example figures (from facts.md / you), or soften the promise?
14. **No real POS visual** — needs an approved screenshot if we want one.

## Mobile app development service page (`.../services/mobile-app-development/page.tsx`)

15. **Meta/schema says "See our work" but the page has no link to `/work/`** (nor
    to custom-software), though the copy deck's internal-links list names both.
    Add those internal links?
16. Body says "Book a free 30-minute call" but the button says "Get a free
    quote" — matches the deck; wording question only.
17. No real app visual (needs an approved screenshot).

## E-commerce websites service page (`.../services/ecommerce-websites/page.tsx`)

18. **"(Full SEO.)" shows as an internal note** (line 107; came from the deck's
    "(Full SEO → /services/seo/.)"). Suggest a real link: *"See our [SEO
    service](/services/seo/)."* OK?
19. H1 length (same as items 9/12); wording question.
20. H2 sizing on this page too (see the H2 sizing item below).

## Get a quote page + shared ContactForm

21. **The "privacy policy" link (and /terms/, /cookie-policy/) 404** — already in
    NOW.md; blocks launch; waits on your privacy copy. (The form submit-row links
    to `/privacy/`.)
22. **Apostrophes in `ContactForm/action.ts` success/error strings** ("You've",
    "we'll") are straight; the rest of the site uses curly ’. I left these
    because tests may match the exact strings — confirm and I'll switch them (and
    update any test).
23. Minor copy: "Tell us what you need" repeats across hero/H2/step 1;
    "free / no obligation / one working day" repeats hero + aside; meta
    description at `page.tsx:24` is a comma splice. Tidy?
24. Form a11y behaviour: each field error has its own `role="alert"`, so an empty
    submit announces ~6 alerts at once while focus also jumps to the first field.
    Consider dropping `role="alert"` on field-level errors (aria-describedby
    already covers them). Want me to change this? (behavioural, so flagging.)

## About page (`src/app/(site)/about/page.tsx`)

25. **Meta description says "Meet the team behind Compass Digital"** but the page
    has no team section. Add a team section (needs real names/photos/bios — I
    won't invent), or change the meta description?

## Contact page (`src/app/(site)/contact/page.tsx`)

26. Comma splices at lines 42 and 137-138; "all we need" understates the
    required fields (business name, service, consent). Tidy wording?
27. Confirm "Always open; we reply within one working day" is accurate.
28. Hardcoded phone/email in the page (lines 64-91) — consider sourcing from
    `site.contact` so there's one source of truth (not a copy change, but needs
    confirming the values match facts.md).
29. The "free first call" aside and the empty half of the form band at 1440 could
    be given more structure (two-column heading|form). Held as a layout judgment.

## FAQ page (`src/app/(site)/faq/page.tsx`)

30. H1 "The questions owners actually ask." — "actually" is mild filler (approved
    copy). Drop it? Meta description (line 29) has a comma splice.

## Industry detail pages (claims to confirm against facts.md)

31. **Restaurants/cafés:** "Keep serving through an internet **or power** cut" —
    facts.md backs offline/internet only, not power-cut (depends on hardware).
    Confirm or drop "or power". Also "with no lost dockets" is an absolute promise.
32. **Travel & tourism / E-commerce brands:** several "ranks on Google" / "show up
    when people search" lines read as ranking guarantees; and "ready for the
    payment methods international guests use" is absolute. Soften to effort-based
    wording? Also travel meta says "See our work" with no work link (CeylonPrivé
    case study is deferred — publish or change meta).
33. **E-commerce brands:** `page="Ecommerce brands"` (goes into WhatsApp prefill +
    tracking) but the page text says "E-commerce" — align the label spelling?

## Insights & Work lists

34. **Insights list** currently has no closing "Talk to us" action and the lead
    restates the H1. Add a close band / tighten the lead? (The hub is
    deliberately plain pending the 154.4 designed layout — flagging, not
    redesigning.)
35. **Work page headline "Real businesses, real results." (HIGH)** — the public
    list is demo sites + our own product; the one client case study (CeylonPrivé)
    is still a draft and facts.md records no results. This headline may overstate.
    `e2e/work.spec.ts:32` asserts it, so changing it needs your decision + a test
    update. Also the work meta/intro promise a CeylonPrivé/client story link that
    isn't live yet (publish the case study or adjust the copy).
36. Work close: body "Book a free 30-minute call" vs button "Get a free quote"
    (same wording question as the service pages). "We're adding our work here"
    empty-state text also shows when there are client entries but no demos —
    want me to gate it to the truly-empty case? (small logic change)

## Service-page H2 sizing (judgment call, affects SEO + POS + maybe others)

- Several service pages put two full-size (up to 72px) H2s side by side, which
  dwarfs the copy and wraps lopsidedly at 1440. The auditor suggests `size="h3"`
  (keeping heading level 2) on those side-by-side H2s. I've held this to keep it
  consistent across all service pages — approve once and I'll apply it uniformly.

## Insight & case-study article bodies (`content/insights/*.mdoc`, `content/work/ceylonprive-travels.mdoc`)

37. **"TODO (owner)" placeholder blockquote (BLOCKS PUBLISH).** All three insight
    `.mdoc` articles and the CeylonPrive Travels case study open with a
    `> TODO (owner): …` blockquote. They are all `draft: true`, so they only
    appear in preview, not on the live site — but the real opening copy must be
    written (by you) and the TODO removed before any of them is published. Not a
    visual bug, so left for you. → Please supply the opening copy, or confirm
    these stay draft-only for launch.

## Design pattern decision (affects several pages)

- **Whole-card clickable tiles:** items 6 above and the homepage card grids use a
  heading + a separate "→" link. DESIGN.md supports a stretched link making the
  whole tile clickable. I've deferred this everywhere pending your OK, because it
  also removes the duplicated visible label (a copy change). Approve once and
  I'll apply it across all card grids.

---

# 155.3 — claim-truth decisions (copy, not visual)

The copy-truth pass checked every claim against `docs/content/facts.md`. Nothing
below was changed in the code — per the rules I don't rewrite approved copy or
invent facts. For each, either confirm it's fine as written, or tell me how to
soften/remove it and I'll apply it in one follow-up pass. Grouped by theme; the
sign-off sheet is `docs/content/review.md`.

Most of these are **"local knowledge" / "results" phrasings** that read as claims
but aren't backed in facts.md. They're defensible marketing language — the ask is
just whether you're comfortable stating them, or want them softened.

### Highest priority (reads as a claim of real client outcomes)

- **38. "Real businesses, real results." (work page H1).** The public list is demo
  sites + our product, the one real client study (CeylonPrivé) is a draft, and
  facts.md confirms **no outcome/result numbers**. This reads as a promise of
  measured client results we can't show. (Same as item 35.) → Replace with a plain
  H1 (e.g. "Our work"), or supply real results to back it?
- **39. CeylonPrivé "full story" link (work page + work.md).** Copy points to "the
  full story" / "our work for CeylonPrivé", but `ceylonprive-travels.mdoc` is
  `draft: true` — nothing is live to link to. → Publish the case study (needs its
  opening copy + hero, item 37), or drop the link until it's ready?
- **40. CeylonPrivé case-study body (draft).** Says "bespoke tours", "secure
  international bookings", "complex itineraries… smoothly". facts.md confirms only
  "a custom web platform" + the tech stack. → Confirm these are accurate, or trim
  to what's confirmed, before publishing.

### "Local knowledge / experience" claims (confirm you're comfortable stating)

- **41.** home ("trades we know well"), industries ("industries we know").
- **42.** travel-and-tourism: "real experience in tourism here in Sri Lanka".
- **43.** website design: "know the local market well".
- **44.** SEO: "strong local knowledge of… search".
- **45.** e-commerce websites: "local payment knowledge".
  → These imply track record/expertise. OK as-is, or soften (e.g. "built for the
  local market")?

### "Results / outcome" promises (confirm or soften)

- **46.** travel-and-tourism / industries: "win (more) direct bookings", "before an
  agency takes the cut", "keep more of every sale".
- **47.** SEO: "better Google rankings, faster pages and more enquiries".
- **48.** e-commerce brands / industries / website design: "more orders", "ranks on
  Google", "built to rank".
  → These promise outcomes. Keep as aspirational benefit copy, or soften to
  capability ("set up to compete on Google")?

### Capability promises not in facts.md (confirm they're true)

- **49. POS survives a power cut/dip** (pos-systems, faq, retail-shops,
  restaurants-and-cafes). facts.md says only "works offline" (internet). → Does the
  POS keep working through a **power** cut too? If not, change to "internet cut".
- **50.** restaurants: kitchen tickets / "no lost dockets". Confirm the POS does this.
- **51. "Free SEO review"** (SEO page) and **"demo" / "demo quote"** (POS page).
  facts.md confirms only the **free 30-minute call**. → Are a free SEO review and a
  POS demo really on offer, or should these say "free call"?
- **52.** e-commerce/services: store↔POS "stock and sales stay in step" / "one way of
  working". Confirm we deliver this integration.
- **53.** travel: "payment methods international guests use". Confirm.
- **54.** mobile apps / custom software: "Tested properly". Confirm (fine as a
  general promise).
- **55.** faq: "we set up hosting, email and domains". Confirm this is a service.
- **56.** pos-systems: "examples in Sri Lankan rupees" — none are actually shown.
  → Remove the line, or add LKR examples?

### Accuracy / privacy / team

- **57. "Meet the team" (about page meta + copy).** There is **no team section**
  (team held per facts.md). → Change the About meta/intro so it doesn't promise a
  team, or add the team section (needs your OK to publish names/photos).
- **58. ContactForm: "We only use your details to reply to you."** Enquiries are
  also stored in a Google Sheet (158.x), so this privacy statement may be
  incomplete — and privacy wording is yours, not mine. → Confirm the wording or
  give me the line you want.
- **59. e-commerce websites: payment methods "half your customers don't have".**
  An invented proportion (no source). → Drop the fraction or give a backed figure.

### Draft / unpublished content (must not ship as-is)

- **60. Three insight articles** (`choosing-a-pos-system-sri-lanka`,
  `get-found-on-google-sri-lanka`, `website-cost-sri-lanka`) are all `draft: true`
  with a `TODO (owner)` blockquote and empty headings. Preview-only now; need real
  copy from you before publishing. (Covers item 37's insights.)
- **61. Testimonial** `buddhima-pallawala.yaml` is `draft: true` and
  `permissionConfirmed: false`, though its text is taken from the live case study.
  facts.md says **no testimonials are confirmed available**. → It stays unpublished
  until you confirm the content **and** permission. Do not publish without both.

### Minor (not blocking)

- "fair pricing" (about) — fine, but note no prices are shown.
- JSON-LD `availableLanguage: "English"` is not in facts.md (SEO metadata, 157.2).
- Pick one of "one working day" (pages) vs "one business day" (facts.md) and use it
  everywhere.

## 155.3 — clarify suggestions (optional copy polish, your call)

Plain-language tidy-ups from the clarify pass. All optional; say which to apply.

- **home:** cut the "see Work" note; give "We reply within one working day" its own
  line; use "one team" less often.
- **services:** use "six" consistently (H2 says "six", body says "6 services").
- **website design / e-commerce websites:** shorten the comma-chain H1; make the
  "(Full SEO…)" aside a normal sentence.
- **SEO:** plainer wording than "search intent"; one next step (review vs call).
- **pos:** shorten the H1; one label for the call.
- **get-a-quote:** "free / no obligation / one working day" and "Tell us what you
  need" repeat; trim.
- **contact:** fix the comma splices.
- **about / mobile / custom software / industry pages:** body says "Book a free
  30-minute call" but the button says "Get a free quote" — say the form is how you
  book the call.
- **work:** plain H1 (ties to item 38).
- **faq:** drop "actually" from the H1 (also noted as item 30).
