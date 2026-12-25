# Verification report — rooms

<!-- Written by acproof verify. Do not edit. -->

- Commit: `d43697acb4adab4c073e3edd325e1acc4ab3c7d6`
- Created: 2026-12-25T09:46:04.393Z
- Evaluator: ran 2026-12-25T09:49:47.238Z

## Gates

| Command | Exit |
|---|---|
| `npm run lint` | 0 |
| `npm run build` | 0 |
| `npm test` | 0 |
| `acproof design lint` | 0 |

## Test roots (as approved; the AC tests ran with these)

| Root | Object |
|---|---|
| `e2e` | `b10aec4944ee0f56fb0d185ea1feacd2ee870042` |

## Acceptance criteria

| AC | Type | Test exit | Verdict |
|---|---|---|---|
| AC-01 | e2e | 0 | pass |
| AC-02 | e2e | 0 | pass |
| AC-03 | e2e | 0 | pass |
| AC-04 | e2e | 0 | pass |
| AC-05 | e2e | 0 | pass |
| AC-06 | e2e | 0 | pass |
| AC-07 | e2e | 0 | pass |
| AC-08 | e2e | 0 | pass |
| AC-09 | e2e | 0 | pass |
| AC-10 | e2e | 0 | pass |
| AC-11 | e2e | 0 | pass |

### AC-01: All rooms are listed with their capacity and equipment

**Verdict:** pass — In the running app (dev and production build) / lists Rooms A-E in order, and every name, capacity and equipment text matches the Rooms table; neither no-rooms nor people-error is present.

`node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/rooms/list.spec.ts` → exit 0

```
[WebServer] ⚠ Warning: Next.js ignored pnpm-lock.yaml in /Users/aatar because it is outside the current Git repository (/Users/aatar/Desktop/Repos/room-booking).
[WebServer]  To use this directory, set `turbopack.root` in your Next.js config.
[WebServer] 

Running 1 test using 1 worker

  ✓  1 [chromium] › e2e/acceptance/rooms/list.spec.ts:12:1 › all rooms are listed with their capacity and equipment (559ms)

  1 passed (2.6s)
```

### AC-02: The list is narrowed by number of people

**Verdict:** pass — Besides the test's 8, I entered 1, 4, 5, 6, 7, 12, 13 and 20: each listed exactly the rooms with that capacity or more, with the value in the address and still in the field. The locked test covers the state before the press, and the form only submits on the button or Enter.

`node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/rooms/filter-people.spec.ts` → exit 0

```
[WebServer] ⚠ Warning: Next.js ignored pnpm-lock.yaml in /Users/aatar because it is outside the current Git repository (/Users/aatar/Desktop/Repos/room-booking).
[WebServer]  To use this directory, set `turbopack.root` in your Next.js config.
[WebServer] 

Running 1 test using 1 worker

  ✓  1 [chromium] › e2e/acceptance/rooms/filter-people.spec.ts:4:1 › the list is narrowed by number of people (1.8s)

  1 passed (3.8s)
```

### AC-03: The list is narrowed to rooms with all the needed equipment

**Verdict:** pass — I checked all seven combinations of the checkboxes, including two the test does not try (Screen+Video: D and E; Whiteboard+Video: E). All five rooms stayed listed before the press; after it the list, the equipment parameters and the checked boxes were right.

`node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/rooms/filter-equipment.spec.ts` → exit 0

```
[WebServer] ⚠ Warning: Next.js ignored pnpm-lock.yaml in /Users/aatar because it is outside the current Git repository (/Users/aatar/Desktop/Repos/room-booking).
[WebServer]  To use this directory, set `turbopack.root` in your Next.js config.
[WebServer] 

Running 5 tests using 1 worker

  ✓  1 [chromium] › e2e/acceptance/rooms/filter-equipment.spec.ts:14:3 › rooms with screen (1.5s)
  ✓  2 [chromium] › e2e/acceptance/rooms/filter-equipment.spec.ts:14:3 › rooms with whiteboard (1.7s)
  ✓  3 [chromium] › e2e/acceptance/rooms/filter-equipment.spec.ts:14:3 › rooms with video (1.9s)
  ✓  4 [chromium] › e2e/acceptance/rooms/filter-equipment.spec.ts:14:3 › rooms with screen and whiteboard (1.7s)
  ✓  5 [chromium] › e2e/acceptance/rooms/filter-equipment.spec.ts:14:3 › rooms with screen and whiteboard and video (1.8s)

  5 passed (10.6s)
```

### AC-04: Number of people and equipment narrow the list together

**Verdict:** pass — The test proves 10 with Screen and Whiteboard lists only Room E. In the running app other combinations also narrowed together: 8 with Whiteboard gave C and E, 9 with Video gave D and E, 13 with Screen gave E.

`node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/rooms/filter-combined.spec.ts` → exit 0

```
[WebServer] ⚠ Warning: Next.js ignored pnpm-lock.yaml in /Users/aatar because it is outside the current Git repository (/Users/aatar/Desktop/Repos/room-booking).
[WebServer]  To use this directory, set `turbopack.root` in your Next.js config.
[WebServer] 

Running 1 test using 1 worker

  ✓  1 [chromium] › e2e/acceptance/rooms/filter-combined.spec.ts:4:1 › number of people and equipment narrow the list together (809ms)

  1 passed (2.9s)
```

### AC-05: An address with filters opens the narrowed list

**Verdict:** pass — Opening /?people=6&equipment=screen&equipment=whiteboard listed only C and E, with 6 in the field, Screen and Whiteboard checked and Video not. /?people=13&equipment=screen also opened with the right list and fields.

`node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/rooms/filter-link.spec.ts` → exit 0

```
[WebServer] ⚠ Warning: Next.js ignored pnpm-lock.yaml in /Users/aatar because it is outside the current Git repository (/Users/aatar/Desktop/Repos/room-booking).
[WebServer]  To use this directory, set `turbopack.root` in your Next.js config.
[WebServer] 

Running 1 test using 1 worker

  ✓  1 [chromium] › e2e/acceptance/rooms/filter-link.spec.ts:4:1 › an address with filters opens the narrowed list (472ms)

  1 passed (2.5s)
```

### AC-06: Removing the filters lists all rooms again

**Verdict:** pass — From /?people=10&equipment=video I emptied the field, unchecked Video and submitted with Enter (the test uses the button): Rooms A-E were listed in order with no people-error.

`node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/rooms/filter-removed.spec.ts` → exit 0

```
[WebServer] ⚠ Warning: Next.js ignored pnpm-lock.yaml in /Users/aatar because it is outside the current Git repository (/Users/aatar/Desktop/Repos/room-booking).
[WebServer]  To use this directory, set `turbopack.root` in your Next.js config.
[WebServer] 

Running 1 test using 1 worker

  ✓  1 [chromium] › e2e/acceptance/rooms/filter-removed.spec.ts:4:1 › removing the filters lists all rooms again (483ms)

  1 passed (2.5s)
```

### AC-07: A message is shown when no room matches

**Verdict:** pass — Entering 21 and 1000 listed no room and showed 'No rooms match these filters.' without people-error; 20 still listed Room E.

`node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/rooms/no-match.spec.ts` → exit 0

```
[WebServer] ⚠ Warning: Next.js ignored pnpm-lock.yaml in /Users/aatar because it is outside the current Git repository (/Users/aatar/Desktop/Repos/room-booking).
[WebServer]  To use this directory, set `turbopack.root` in your Next.js config.
[WebServer] 

Running 1 test using 1 worker

  ✓  1 [chromium] › e2e/acceptance/rooms/no-match.spec.ts:4:1 › a message is shown when no room matches (708ms)

  1 passed (2.7s)
```

### AC-08: A number of people that is not valid is refused with the reason

**Verdict:** pass — All six values, and also ' 8', '+3', an Arabic digit and HTML text, showed the exact message in color.feedback.danger (#b3261e light, #ffb4ab dark) and stayed in the field as entered. 0 and abc with Whiteboard, and the address with abc, listed B, C and E.

`node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/rooms/invalid-people.spec.ts` → exit 0

```
[WebServer] ⚠ Warning: Next.js ignored pnpm-lock.yaml in /Users/aatar because it is outside the current Git repository (/Users/aatar/Desktop/Repos/room-booking).
[WebServer]  To use this directory, set `turbopack.root` in your Next.js config.
[WebServer] 

Running 7 tests using 1 worker

  ✓  1 [chromium] › e2e/acceptance/rooms/invalid-people.spec.ts:14:3 › 0 people is refused (772ms)
  ✓  2 [chromium] › e2e/acceptance/rooms/invalid-people.spec.ts:14:3 › -1 people is refused (703ms)
  ✓  3 [chromium] › e2e/acceptance/rooms/invalid-people.spec.ts:14:3 › 2.5 people is refused (728ms)
  ✓  4 [chromium] › e2e/acceptance/rooms/invalid-people.spec.ts:14:3 › 6.0 people is refused (739ms)
  ✓  5 [chromium] › e2e/acceptance/rooms/invalid-people.spec.ts:14:3 › 1e1 people is refused (723ms)
  ✓  6 [chromium] › e2e/acceptance/rooms/invalid-people.spec.ts:14:3 › abc people is refused (695ms)
  ✓  7 [chromium] › e2e/acceptance/rooms/invalid-people.spec.ts:24:1 › text in the address instead of a number is refused (241ms)

  7 passed (6.6s)
```

### AC-09: Unknown equipment in the address is ignored

**Verdict:** pass — /?equipment=projector&equipment=video listed D and E with only Video checked. Only unknown values (projector, SCREEN, empty) listed all five rooms.

`node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/rooms/unknown-equipment.spec.ts` → exit 0

```
[WebServer] ⚠ Warning: Next.js ignored pnpm-lock.yaml in /Users/aatar because it is outside the current Git repository (/Users/aatar/Desktop/Repos/room-booking).
[WebServer]  To use this directory, set `turbopack.root` in your Next.js config.
[WebServer] 

Running 1 test using 1 worker

  ✓  1 [chromium] › e2e/acceptance/rooms/unknown-equipment.spec.ts:4:1 › unknown equipment in the address is ignored (283ms)

  1 passed (2.4s)
```

### AC-10: The filter fields have names for assistive technology

**Verdict:** pass — The accessibility tree of the running app has textbox 'Number of people', checkboxes 'Screen', 'Whiteboard' and 'Video conferencing', and button 'Show rooms'.

`node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/rooms/field-names.spec.ts` → exit 0

```
[WebServer] ⚠ Warning: Next.js ignored pnpm-lock.yaml in /Users/aatar because it is outside the current Git repository (/Users/aatar/Desktop/Repos/room-booking).
[WebServer]  To use this directory, set `turbopack.root` in your Next.js config.
[WebServer] 

Running 1 test using 1 worker

  ✓  1 [chromium] › e2e/acceptance/rooms/field-names.spec.ts:3:1 › the filter fields have names for assistive technology (299ms)

  1 passed (2.3s)
```

### AC-11: Going back and forward restores the list and the fields

**Verdict:** pass — Two steps back and two forward through 8+Whiteboard and abc+Video, with an edit left unapplied, restored the list and fields from the address each time in Chromium, on dev and on the production build. Chromium reloaded the page each time, so the reset for a page kept in memory was read in the code, not seen running.

`node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/rooms/back-forward.spec.ts` → exit 0

```
[WebServer] ⚠ Warning: Next.js ignored pnpm-lock.yaml in /Users/aatar because it is outside the current Git repository (/Users/aatar/Desktop/Repos/room-booking).
[WebServer]  To use this directory, set `turbopack.root` in your Next.js config.
[WebServer] 

Running 1 test using 1 worker

  ✓  1 [chromium] › e2e/acceptance/rooms/back-forward.spec.ts:4:1 › going back and forward restores the list and the fields (1.5s)

  1 passed (3.5s)
```
