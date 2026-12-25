# Tasks — book-room

The agent's plan for building book-room, in order. Not locked: revise it as you learn. Done is decided by the ACs in spec.md, not by these boxes.

- [ ] `T-01` Book a room with the form: stored in the database, then confirmed
  - **Covers:** `AC-02`, `AC-05`, `AC-14`
- [ ] `T-02` Refuse a booking that breaks a rule, with the reason, on the server and in Istanbul time
  - **Covers:** `AC-03`, `AC-04`, `AC-06`, `AC-07`, `AC-08`, `AC-09`, `AC-13`, `AC-16`, `AC-18`, `AC-19`
- [ ] `T-03` Never two overlapping bookings in a room, also for simultaneous requests and a double press
  - **Covers:** `AC-10`, `AC-11`, `AC-12`, `AC-15`
- [ ] `T-04` Book links on the rooms, each opening a fresh form
  - **Covers:** `AC-01`, `AC-17`
- [ ] `T-05` Add to REFERENCES.md how to start the app at a chosen time (`e2e/helpers/clock.mjs`)
  - **Covers:** `AC-07`, `AC-08`, `AC-09`
