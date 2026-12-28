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
