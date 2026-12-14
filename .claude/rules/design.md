---
paths:
  - src/components/**
  - src/app/**/*.tsx
  - src/app/**/*.css
  - src/styles/**
  - design-preview/**
---

Mostly minimalist, generous white space; partly immersive only where DESIGN.md names it. Colours: black `#000000`, white `#FFFFFF`, red `#FF0000` as a sparing accent. No gradients, glows, glassmorphism, emoji icons, stock 3D blobs or template sections. Keyboard works everywhere, visible focus, `prefers-reduced-motion` respected, tap targets 44 px+, one H1 per page. `next/image` for images; `next/font` self-hosted with only the weights used. Client Component only where interaction needs it.

Logo: wordmark in primary/highlighted places, symbol-only mark in secondary places, favicon and app icon. Complete light/dark set in `images/`, named by the logo's own colour = the background it sits on: `logo-wordmark-black.svg` + `logo-mark-black.svg` on light backgrounds; `logo-wordmark-white.svg` + `logo-mark-white.svg` on dark backgrounds (wordmark = text + red needle, mark = circle + needle). `images/` is local-only (git-ignored); copy the chosen, optimised asset into the app (`public/` or `src/`) when you build a page.

Design direction and critique come from Impeccable (`/impeccable init|shape|critique|audit`) and the web-design-guidelines skill; reference spacing/type/rhythm from awesome-design-md DESIGN.md files by URL only. Do not use taste-skill (removed for security).
