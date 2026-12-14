# Jira build plan — gap review (COMDIGIT-119)

Read-only review (task G.1). Nothing in Jira or the codebase was changed. Tool commands were verified against each tool's own GitHub/PyPI README on 2026-12-14.

## Summary

- **Blocking: 4** — all are `taste-skill` references. taste-skill was removed from the toolset (skills.sh flagged it HIGH risk / confirmed malware in `library/sites.json` + prompt-injection surface) and is NOT installed. Every step that installs, references or depends on it must be rewritten before it is run.
- **Should-fix: 11** — ordering/standalone gaps, two oversized steps, missing operational work (email deliverability, CRM backups, terms/legal), one wrong install command.
- **Nice-to-have: 5** — minor command/capitalization, token economy, monitoring.

Execution order reviewed: G.1 → S.1 → 44.1–44.3 → 152.1–152.5 → 153.1–153.5 → 152.6–152.7 → 154.x → 160.x → 158.x → 157.x → 156.x → 155.x → 159.x. The order is internally sound: every named input file is produced by an earlier step in this order, with the specific exceptions noted below.

---

## BLOCKING — taste-skill removal

### S.1 — installs taste-skill
- **Problem:** Step 2 installs taste-skill: `npx skills add https://github.com/Leonxlnx/taste-skill --skill "design-taste-frontend"`. This tool is removed for security and must not be installed.
- **Why it matters:** Installing it reintroduces the flagged malware/prompt-injection surface into the project toolchain.
- **Fix (exact wording):** Delete that bullet entirely. Replace the "design tools" set so it reads:
  > Design tools are: Impeccable, unslop, web-design-guidelines, and awesome-design-md (read by URL only). Do NOT install taste-skill — it has been removed for security.
  Also change the Node check line from "Node 22+" justification tied to taste-skill to simply: "check Node is 22 or newer for the other tools."

### S.1 (4b, design.md rule) — taste-skill guidance baked into the path rule
- **Problem:** The `.claude/rules/design.md` body ends with: "taste-skill: during the design tasks (152.x) only as a reference for layout and rhythm, never for its palettes, fonts or stock photos; once DESIGN.md exists, only as a checker."
- **Why it matters:** This permanently tells every design session to use a removed, malicious tool.
- **Fix (exact wording):** Replace that clause with:
  > Design direction and critique come from Impeccable (`/impeccable init|shape|critique|audit`) and the web-design-guidelines skill; reference spacing/type/rhythm from awesome-design-md DESIGN.md files by URL only. Do not use taste-skill (removed for security).

### 152.3 (step 3) — uses taste-skill as a reference
- **Problem:** "Use taste-skill as a reference only (S.1's design rule allows this during 152.x): its guidance for a 'service' business ..."
- **Why it matters:** The preview build would load the removed tool.
- **Fix (exact wording):** Replace step 3 with:
  > 3. For layout and rhythm reference, have the auditor read the awesome-design-md "service/agency" and Apple DESIGN.md files by URL (already requested in step 2) and apply the web-design-guidelines skill's layout/spacing guidance. Keep our brand colours and chosen font; borrow structure, never another site's palette, fonts or stock photos.

### 155.2 (step 3) — taste-skill consistency check
- **Problem:** "Run taste-skill's consistency check on 2–3 pages as advice only."
- **Why it matters:** Same removed-tool dependency; also `scripts/consistency.mjs` is part of the flagged package.
- **Fix (exact wording):** Replace step 3 with:
  > 3. Run the web-design-guidelines review across 2–3 key pages and `npx impeccable audit` for cross-page consistency (spacing, type scale, section rhythm); treat findings as advice and reconcile against DESIGN.md.

---

## SHOULD-FIX

### 152.7 — `src/components/ui/index.ts` barrel is never created
- **Problem:** 154.3, 154.4 and 160.4 all read "the export names in `src/components/ui/index.ts`", but 152.7 only says "Build in src/components/ui/" and never creates the barrel file.
- **Why it matters:** Three later steps read a file that no step writes; they become non-standalone.
- **Fix:** Add to 152.7 step 1: "Export every component from a single `src/components/ui/index.ts` barrel so later tasks can read the export list without opening each file."

### 154.4 vs 158.3 — privacy page ordering / ownership conflict
- **Problem:** 154.4's page list includes "Privacy policy (text from you; Claude must not write legal text)", but the privacy copy (`docs/content/pages/privacy.md`) is only drafted in 158.3, which runs *after* all of 154.x in the order. At 154.4 the file does not exist.
- **Why it matters:** 154.4 would build a privacy page with no copy, or invent legal text (forbidden).
- **Fix:** In 154.4, change the privacy line to: "Privacy policy — build the page shell only; its text comes from task 158.3 and from Harsha. Skip this page until 158.3 has written docs/content/pages/privacy.md, then build it in a later 154.4 run." Note the dependency in 158.3 step 4.

### 158.1 — references DECISIONS.md but does not list it in Read-only
- **Problem:** Step 4 says honeypot/time check behaviour is "as docs/crm/DECISIONS.md says", but the Read-only list is `docs/NOW.md, DESIGN.md ##Components, facts services, docs/crm/API.md`.
- **Why it matters:** The step cannot know the chosen spam strategy after `/clear`.
- **Fix:** Add `the spam-protection part of docs/crm/DECISIONS.md` to 158.1's Read-only line.

### Missing work — transactional email deliverability (new step 158.5)
- **Problem:** 160.5 and 158 send a "team notification" email for new leads, but nothing sets up SPF/DKIM/DMARC for the sending service (Resend/SES/etc.) or verifies the sending domain. 159.2 only preserves the existing MX records.
- **Why it matters:** Lead-notification emails will land in spam or be rejected; "a test enquiry lands in the team inbox" (158 done-when) can silently fail.
- **Fix:** Add step 158.5 (below).

### Missing work — CRM database backups & restore (new step 160.7)
- **Problem:** 159.2 backs up WordPress, but the new CRM database (the system of record for every lead) has no backup/restore/retention step.
- **Why it matters:** Data loss of real customer leads with no recovery path.
- **Fix:** Add step 160.7 (below).

### Missing work — Terms / legal pages
- **Problem:** Privacy is covered (158.3), but no Terms of Service / legal notice page, and no decision on whether one is needed for a Sri Lankan services site.
- **Why it matters:** Common launch requirement; also referenced implicitly by the footer "legal links".
- **Fix:** In 154.1 interview, add "Do we need a Terms page or legal/company-registration notice? If so, Harsha supplies the text (Claude must not write legal text)." Build it as a 154.4 run if yes.

### Missing work — cookie consent (conditional)
- **Problem:** 158.3 defaults to cookieless Vercel Analytics (no banner needed) but optionally adds GA4. If GA4 is chosen there is no consent banner / cookie notice step.
- **Why it matters:** GA4 sets cookies; a consent notice is expected and PDPA-relevant.
- **Fix:** Add to 158.3 step 1: "If GA4 is chosen, also add a minimal consent notice and gate GA4 loading on consent; if Vercel Analytics only, state in docs/security.md that no cookie banner is required and why."

### 160.4 — too large for one session; split
- **Problem:** One step builds leads/contacts list + search/filter, contact detail page, a full pipeline board, notes/activities, follow-up views, and a dashboard, all with tests and audits.
- **Fix:** Split into 160.4a (leads/contacts list + detail), 160.4b (pipeline board + notes/activities + follow-ups), 160.4c (dashboard). Each is one branch/PR.

### S.1 — too large for one session; split
- **Problem:** S.1 installs 7 tools *and* writes CLAUDE.md, six rule files, a finish skill, an auditor agent, NOW/log/.env.example, the initial main commit, and the graphify hook — a very long interactive session.
- **Fix:** Split into S.1a (install tools, run doctors, confirm versions) and S.1b (write CLAUDE.md, rules, skill, agent, docs and the graphify hook). Keeps each session reviewable and token-lean.

### S.1 / web-design-guidelines — install command is not the documented form
- **Problem:** S.1 installs it as `npx skills add https://github.com/vercel-labs/agent-skills --skill web-design-guidelines`. The repo README documents only `npx skills add vercel-labs/agent-skills` (installs the collection; the URL + `--skill` form is not shown).
- **Why it matters:** The command may fail or behave differently than expected.
- **Fix:** Change to `npx skills add vercel-labs/agent-skills` and note that `web-design-guidelines` becomes available from the installed collection (no slash command; the agent loads it on request).

### 44.3 / 154.x — Sinhala/Tamil content ownership undefined
- **Problem:** 44.3 asks "do we need Sinhala/Tamil?" and 152.2/152.6 handle fonts, but no step covers *who writes/translates* the Sinhala/Tamil copy or reviews it, nor how it flows through 154.2.
- **Why it matters:** A yes answer has no execution path for the actual translated content.
- **Fix:** Add to 44.3 step 4: "If yes, record who provides the translations (Harsha / a translator — Claude must not invent translated copy) and add a per-locale copy track to 154.2."

---

## NICE-TO-HAVE

- **claude-seo org capitalization:** canonical repo is `AgriciDaniel/claude-seo` (lowercase "i"); the parent ticket and several places use `AgricIDaniel`. GitHub URLs are case-insensitive so it resolves, but use `AgriciDaniel` to match the README. Also `/seo drift` always takes a subcommand (`baseline|compare|history`) — the plan already uses `/seo drift baseline`/`compare`, which is correct.
- **Impeccable `detect` is CLI-only, not a slash command:** the plan already uses `npx impeccable detect ...` in 152.4, 153.2 and 155.2 (correct). Keep it that way; do not convert to `/impeccable detect`.
- **Repeated audit passes (token/time):** unslop + Impeccable + web-design-guidelines run per-page in 154.4, again per-page in 155.1, site-wide in 155.2, and again in 159.1. This is heavy. Consider making 155.1 a targeted "only pages 155.x flags" pass rather than every page, to save tokens.
- **auditor subagent + slash skills:** S.1 (4d) already warns some `/seo`, `/impeccable`, `/unslop` slash skills may not run inside the sonnet auditor subagent. Several steps route these through the auditor. Expect to fall back to the main session saving output to a file, as 4d allows — worth stating in NOW.md so it is not re-discovered each time.
- **GSAP into design-preview:** 152.3 step 5 says "ask before copying gsap from npm into design-preview/vendor/" while 154.5 installs gsap via npm/pnpm. Minor inconsistency (design-preview is framework-less static). Make 152.3 explicit that the preview uses a vendored gsap file, the app uses the npm package.

---

## Suggested NEW steps

- **158.5 — Email deliverability for lead notifications** (branch `feat/email-deliverability`): verify the sending domain for the notification provider chosen in 160.1/DECISIONS.md; document the SPF/DKIM/DMARC records Harsha must add in DNS (he adds them himself at launch, 159.2/159.3); send a test notification on the preview and confirm inbox delivery; never store the provider key in the repo.
- **160.7 — CRM database backups & restore** (branch `feat/crm-backups`): enable automated backups on the chosen DB (retention stated), document a restore procedure and who can run it, and test a restore against the test database. Tie retention/PDPA handling of personal data to the privacy page (158.3).
- **154.4-privacy / 154.x — Legal pages** (reuse 154.4 template): build Privacy (text from 158.3) and, if 154.1 says needed, a Terms/legal-notice page (text from Harsha; Claude does not author legal text).
- **158.7 — Cookie consent (only if GA4 chosen in 158.3):** minimal consent notice gating GA4; skip entirely if Vercel Analytics only.
- **S.1a / S.1b — split of S.1** (install vs. write-rules), as above.
- **160.4a / 160.4b / 160.4c — split of 160.4** (lists+detail / pipeline+notes / dashboard), as above.
