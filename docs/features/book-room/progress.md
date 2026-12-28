# Progress — book-room

The agent's notes between sessions, newest last. Not locked. Read this and `git log` at the start of every session; add an entry at the end before you end one. Never change or delete an earlier entry: a correction is a new entry. This is a summary; git holds the record.

<!-- One entry per session (the format: acproof card progress), e.g.

## 2026-12-11 14:05

- **Did:** what changed, commits
- **State:** `unevaluated` what acproof status book-room says, and why
- **Next:** the next step
- **Blocked on:** the decision a human must make, or —
- **Shortcuts:** anything that behaves differently for a test than for a user (a test-only branch, a stub, a value taken from a test), or —
-->

## 2026-12-25 15:07

- **Did:** closed PR #5: its check failed because the branch holds only the approved spec and tests. The implementation (`76ee4d1`, `4669f63`) was reset away earlier and never pushed
- **State:** `approved` nothing is built on this branch
- **Next:** what the human picks below, then the new pull request
- **Blocked on:** how to go on after the rollback: build again from the spec, restore the two commits and have them evaluated, or open a pull request with only the spec from another branch
- **Shortcuts:** —

## 2026-12-28 13:03

- **Did:** the human chose to build again from the spec, without the earlier commits. Built the rules (`src/lib/booking-rules.ts`), the storage (`src/lib/bookings.ts`) and the form (`src/app/book/`) in `3ef0830`. Each opened form has an id, so a booking sent twice before the JavaScript has loaded is made once. On the production build, checked typing, one press and two presses before the JavaScript has loaded
- **State:** `unevaluated` the gates and all AC tests pass; the evaluator has not judged yet
- **Next:** read the evaluator's verdicts in `report.md`, fix any `fail`, then push and open the pull request
- **Blocked on:** —
- **Shortcuts:** —

## 2026-12-28 13:09

- **Did:** the evaluator failed `AC-06`: a changed request with the day `02027-03-16` could book a taken room, because the overlap check compares the day's text. A year with extra leading zeros is now refused with "Choose a day."; commit `f96d9ed`
- **State:** `unevaluated` the gates and all AC tests pass; the evaluator has not judged this commit yet
- **Next:** read the evaluator's verdicts in `report.md`, then push and open the pull request
- **Blocked on:** —
- **Shortcuts:** —

## 2026-12-28 13:16

- **Did:** the evaluator judged all 19 ACs as pass on `f96d9ed`; committed its report
- **State:** `done` the evaluator passed every AC on the verified commit
- **Next:** a human reviews and merges the pull request
- **Blocked on:** —
- **Shortcuts:** —
