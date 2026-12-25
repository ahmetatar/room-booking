# Progress — rooms

The agent's notes between sessions, newest last. Not locked. Read this and `git log` at the start of every session; add an entry at the end before you end one. Never change or delete an earlier entry: a correction is a new entry. This is a summary; git holds the record.

<!-- One entry per session (the format: acproof card progress), e.g.

## 2026-12-11 14:05

- **Did:** what changed, commits
- **State:** `unevaluated` what acproof status rooms says, and why
- **Next:** the next step
- **Blocked on:** the decision a human must make, or —
- **Shortcuts:** anything that behaves differently for a test than for a user (a test-only branch, a stub, a value taken from a test), or —
-->

## 2026-12-25 12:46

- **Did:** Built the room list and its filters (`src/lib/rooms.ts`, `src/app/page.tsx`, `src/app/filter-form.tsx`) as a plain GET form, so it works before the JavaScript loads. On the production build, checked by hand edits made before the JavaScript loads and going back and forward. The reset for a page the browser kept in memory was checked only with a simulated `pageshow` event.
- **State:** `unevaluated` the gates and all AC tests pass; the evaluator has not judged yet
- **Next:** Read the evaluator's verdicts in `report.md`, fix any `fail`, then push and open the PR.
- **Blocked on:** —
- **Shortcuts:** —

## 2026-12-25 12:50

- **Did:** The evaluator judged all 11 ACs as pass; committed its report.
- **State:** `done` the evaluator passed every AC on the verified commit
- **Next:** A human reviews and merges the PR.
- **Blocked on:** —
- **Shortcuts:** —
