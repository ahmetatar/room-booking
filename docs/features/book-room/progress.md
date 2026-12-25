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
