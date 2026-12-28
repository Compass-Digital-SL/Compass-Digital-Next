# Unslop audit: /contact/ (155.1), 2026-12-28

Verdict: light slop (polish mode). No gradients, emoji or glows; one H1; no horizontal scroll at 390/1440; contact links 44px.
Paths: page.tsx and page.module.css are in src/app/(site)/contact/.

## Visual / CSS (apply directly)
1. [med] page.module.css:57-59 .contactLabel weight 600, only 400/500 loaded (faux bold). Use 500.
2. [med] page.module.css:42-55 contact list is a loose text dump with uneven rhythm (44px links give a wide label-value gap, "Where we are" to "Hours" looks tight). Set .contactList gap:0; li gap:0, padding-block:var(--s3), border-top:1px solid var(--rule).
3. [med] page.module.css:69-74 (page.tsx:114) "The free first call" floats unanchored on the tile band at 1440 and reads as a list continuation at 390. Add background:var(--bg) (not --tile), border-radius:var(--r-tile), padding:var(--s6), align-self:start.
4. [low] page.module.css:77-79 (page.tsx:131) at 1440 the form is 34rem wide and the right half of the band is empty. At min-width 880px make .formWrap a two-column grid (heading left, form right), max-width none.
5. [low] page.module.css:81-90 .form and .submitRow are unused. Delete.
6. [low] page.module.css:16-18 .heroSub 54ch; DESIGN.md lead max is 38ch. Use 38ch.
7. [low] page.tsx:53 s.reachCol has no CSS rule. Remove the class.
8. [low] stale comments: page.tsx:128 and page.module.css:2-4 ("UI only", "158.1 wires it", "no Client Component").

## Copy / fact (defer)
9. [med] page.tsx:137-138 "A short note is all we need, name, how to reach you..." has a comma splice, and understates the form (business name, service, consent also required). Reword.
10. [low] page.tsx:42 comma splice "Reach a real person, no call centre, no middleman."
11. [low] page.tsx:108 "Always open; we reply within one working day." matches facts.md:57 ("business day") but reads oddly as hours. Confirm wording.
12. [low] page.tsx:147-160 closing band sends a visitor already on the contact form to /get-a-quote/. Consider WhatsApp only.
13. [low] page.tsx:64-91 phone and email hardcoded; ContactActions reads them from src/config/site.ts. Use site.contact (no visible change).

## Sibling-bug check
(a) none. (b) finding 1. (c) none. (d) no .srOnly; see 5. (e) finding 2. (f) none, visible apostrophes use &rsquo;. (g) none visible; comments only.

## Unslop vs DESIGN.md
Unslop wants no trailing periods on headlines; "Let's talk about your project." and "Ready when you are." are site style. Unslop's hero visual / signature detail is not proposed (DESIGN.md: minimal, no template imagery).

## Screenshots
docs/design/unslop/contact/before-1440.png, before-390.png. Build passed; server stopped.
