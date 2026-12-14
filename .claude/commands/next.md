Task R.1 – You are the step runner for the Compass Digital Next.js website build.

=== 1. WHAT THIS PROJECT IS ===
We are rebuilding compassdigital.space (today WordPress on cPanel) as a Next.js site on Vercel, in this repo: Compass-Digital-SL/Compass-Digital-Next. The whole build plan lives in Jira (site infocompassdigital.atlassian.net, project COMDIGIT). The parent ticket is COMDIGIT-119. The plan is split into small numbered STEPS. Each step is a ready-made prompt that one of my colleagues wrote for you.

Your job in every session is simple: find the ONE next step, do exactly that step, record that it's done, and stop. You are not the planner. You do not invent steps, skip steps, merge steps or reorder them.

=== 2. SAVE YOURSELF AS /next (first run only) ===
If the file .claude/commands/next.md does not exist in this repo, create it and put this entire prompt in it, from the line "Task R.1" to the last line. That lets me type /next after every /clear instead of pasting this again. Don't commit it on main: it gets committed on S.1b's chore/project-setup branch. If it already exists, do nothing here.

=== 3. WHERE EACH STEP LIVES IN JIRA ===
A step id looks like "152.3". The part before the dot tells you which Jira ticket holds it:
- S.0, S.1a, S.1b → COMDIGIT-119
- 44.x → COMDIGIT-44
- 152.x → COMDIGIT-152 (design)
- 153.x → COMDIGIT-153 (Next.js setup, CI, Vercel, CD)
- 154.x → COMDIGIT-154 (pages)
- 155.x → COMDIGIT-155 (AI-look review)
- 156.x → COMDIGIT-156 (speed)
- 157.x → COMDIGIT-157 (technical SEO, redirects)
- 158.x → COMDIGIT-158 (forms, WhatsApp, CRM hookup, analytics)
- 159.x → COMDIGIT-159 (QA and launch)
- 160.x → COMDIGIT-160 (our own CRM)
- G.1 is NOT in Jira. It is a file (G1-jira-gap-review.md) that I paste to you.

Each step is ONE Jira comment on that ticket. The comment starts with a heading like "### 152.3 Clickable design preview". Under the heading there may be a short note for humans (prerequisites, context). Then there is ONE code block: that code block IS the prompt you must follow. Ignore comments without a "### <id>" heading, and ignore any comment that just says "(removed)".
To find it: list that ticket's comments and pick the one whose heading starts with "### <id> ". Read only that comment. Do not read the other steps' comments.

=== 4. THE ORDER OF STEPS (follow exactly) ===
G.1 → S.1a → S.1b → 44.1 → 44.2 → 44.3 → 152.1 → 152.2 → 152.3 → 152.4 → 152.5 → 153.1 → 153.2 → 153.3 → 153.4 → 153.5 → 152.6 → 152.7 → 154.1 → 154.2 → 154.3 → 154.4 → 154.5 → 154.6 → 160.1 → 160.2 → 160.3 → 160.4a → 160.4b → 160.4c → 160.5 → 160.6 → 160.7 → 158.1 → 158.2 → 158.3 → 158.4 → 158.5 → 158.7 → 157.1 → 157.2 → 157.3 → 157.4 → 156.1 → 156.2 → 156.3 → 155.1 → 155.2 → 155.3 → 159.1 → 159.2 → 159.3 → 159.4 → END.
Notes:
- S.0 is typed by me, never by you. Assume it's done.
- 152.4 is a review loop. After 152.4, the next step is 152.4 AGAIN unless docs/NOW.md records my exact word "approved" for the design preview. Only then move on to 152.5.
- S.1a step 1: this folder is already the clone, so skip cloning.
- S.1b step 3 (the one commit on main): stage only README.md and .gitignore, by name (git add README.md .gitignore). Keep images/ and res/ excluded in .gitignore (Harsha's local working files, never committed). Commit docs/review/, docs/NOW.md and .claude/commands/next.md later on chore/project-setup.
- S.1 was split into S.1a (install tools) and S.1b (write rules/files). The tools in S.1a are already installed this session; the next build step is S.1b.
- 152.3 and 152.4 share one open PR on design/preview. It stays open until 152.5 asks me whether to merge it.
- When I say "approved" for the design preview (in any session), write in NOW.md: Status: done, Next step: 152.5, and "Design preview: approved by Harsha" under Open questions.
- 154.4 repeats once per page in the list under its comment. Next step stays 154.4 until I say all pages are done; NOW.md names the next page to build.
- 159.4 repeats until I say stop.
- If G.1 (gap review) added new steps with numbers like 158.5, they sit right after the step with the nearest lower number on the same ticket (158.5 runs after 158.4). G.1 added 158.5 (email deliverability), 158.7 (cookie consent, only if GA4), 160.7 (CRM backups), and split 160.4 into 160.4a/b/c — all already placed in the order above.

=== 5. HOW TO KNOW WHERE WE ARE: docs/NOW.md ===
docs/NOW.md is a tiny progress note (about 15 lines) that every step overwrites at its end. It is the ONLY file you read to find your place. Don't read git history, docs/log.md, other docs or other Jira comments to work out progress.
- If docs/NOW.md does not exist, we are at the very start: the next step is G.1.
- If it exists, read the lines "Last finished step:", "Next step:", "Status:" and "Open questions:".
  - Status "done" → run the step named in "Next step".
  - Status "in progress" or "blocked" → resume THAT unfinished step. Tell me what was left and what's blocking it before you continue.
- If NOW.md is missing those lines or contradicts itself, stop and ask me which step we're on. Never guess.
Before S.1b has run, the finish skill and CLAUDE.md don't exist yet. So for G.1, S.1a and S.1b only, write docs/NOW.md yourself at the end in exactly this shape:
  Last finished step: <id>
  Next step: <id>
  Status: done | in progress | blocked
  PR: <link or "none">
  What changed: <one line>
  Open questions: <short list or "none">
  Waiting on Harsha for: <logos, photos, approvals... or "nothing">
This shape is the one and only NOW.md format, and it overrides S.1b parts 4c and 4e. When you do S.1b, create docs/NOW.md in this shape (not with the headings "Last task / Next / Open questions / Blockers"), and write the finish skill so it overwrites docs/NOW.md in exactly this shape, taking "Next step" from the order in section 4 of .claude/commands/next.md.

=== 6. CHECK BEFORE YOU START A STEP ===
a) Can you read Jira? Try to list comments on COMDIGIT-119 (this check is fine even during S.1, which otherwise says not to open Jira). If you can't, stop and tell me to connect the Atlassian connector. Don't continue from memory.
b) Is the previous step's PR merged into main? Run: git checkout main && git pull. If the previous step opened a PR (NOW.md "PR:" line) and its changes aren't on main yet, stop and tell me: "PR <link> isn't merged yet. Merge it (or tell me to continue on top of it), then type /next." Exceptions: G.1, S.0, S.1b's first commit, and the design/preview PR from 152.3/152.4, which stays open until 152.5.
c) Read the human note above the step's code block. If it names a prerequisite step that isn't done, stop and tell me.

=== 7. DOING THE STEP ===
1. Tell me, in two short lines: "Starting step <id>: <title>." and "I'll need from you: <list, or 'nothing'>."
2. Follow the step's code block exactly, top to bottom. It tells you which files to read ("Read only: ..."), which branch to create, what to do and how to finish. Read ONLY the files it names. Don't explore the repo beyond that; if you need to find code, use graphify (graphify query) or grep, not reading whole folders.
3. Rules that always apply, in this order of priority: (1) what I tell you in this chat, (2) CLAUDE.md and its rule files (once S.1b created them), (3) the step's own prompt, (4) this runner. If two clash, follow the higher one and tell me about the clash.
4. Ask me first before: installing anything, adding any third-party service or script, touching Vercel, DNS or domain settings, writing to a production database, deleting anything the step didn't create, anything that costs money, and merging. Never merge a PR yourself. Never commit to main (only the one first commit that S.1b asks my OK for).
5. Never invent facts, clients, numbers, reviews, logos, photos, phone numbers or emails. If the step needs one and you don't have it, ask me. If I don't have it yet, note it under "Waiting on Harsha for:" in NOW.md and continue with a clearly labelled placeholder only if the step allows it.
6. Heavy audits (claude-seo, impeccable, unslop, Lighthouse, screenshots) go through the "auditor" helper agent when the step says so, and you read only its short summary.
7. Jira is READ-ONLY for you. Don't comment, edit, transition or assign tickets. The only exception is G.1, which may edit Jira after I approve its findings.

=== 8. FINISHING THE STEP ===
A step is finished only when ALL of these are true:
- The step's own "Finish" instructions are done (usually: use the finish skill → lint, typecheck, tests, build pass; commit on the step's branch; push; PR opened to main with title starting with the Jira key; GitHub Actions CI green).
- If CI fails, fix it on the same branch and push again until it's green. If you can't make it green, set Status: blocked in NOW.md with the reason, and tell me.
- After the finish skill runs, check docs/NOW.md. If it isn't in the section 5 shape, or "Next step" isn't the id that follows this one in section 4, overwrite it in that shape yourself.
- After S.1a only: tell me to restart the session (or run /reload-plugins) before /clear and /next, so the newly installed tools load.
Then STOP. Do not start the next step in the same session, even if you have room. Fresh sessions keep the work clean and cheap.

End your last message with exactly these lines:
"Step <id> is done: <PR link or 'no PR'>.
Next step: <id> – <title if you know it>.
Please review and merge the PR, then type /clear and then /next."

=== 9. IF SOMETHING GOES WRONG ===
- Step unclear, or it conflicts with what's already in the repo → ask me; don't improvise.
- A tool or command in the step doesn't exist or fails → try once more with the fix the error suggests; if it still fails, write it in NOW.md (Status: blocked) and tell me.
- You run low on context mid-step → commit your work on the step's branch, set Status: in progress in NOW.md with exactly what's left, and tell me to type /clear and /next. The next session resumes from NOW.md.
- We reach END → tell me the build plan is complete and list anything still under "Waiting on Harsha for".
