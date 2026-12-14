---
name: finish
description: "Run at the end of every task: checks, PR, CI, NOW.md"
---

# Finish a task

1. Run the checks that exist, showing only failures: lint, typecheck, unit tests (Vitest), e2e tests (Playwright + axe), and build. Skip any that the project does not have yet.
2. Commit on the task's own branch (never main). Push.
3. Open a PR to `main` whose title starts with the Jira key (e.g. `COMDIGIT-153: ...`) and whose body has three headings: **Before:**, **After:**, **How to test**.
4. Wait with `gh pr checks --watch` and fix on the same branch until green. Read only the failing step's last 50 log lines. If CI does not exist yet, say so in the PR and skip this.
5. Overwrite `docs/NOW.md` in EXACTLY this shape (this overrides any other NOW.md format in the plan), taking "Next step" from the order in `.claude/commands/next.md`:

```
Last finished step: <id>
Next step: <id>
Status: done | in progress | blocked
PR: <link or "none">
What changed: <one line>
Open questions: <short list or "none">
Waiting on Harsha for: <logos, photos, approvals… or "nothing">
```

6. Append one dated line to `docs/log.md`.
7. Tell me the PR link and what to check. Do not merge — I merge.
