# Verification report — rooms

<!-- Written by acproof verify. Do not edit. -->

- Commit: `d43697acb4adab4c073e3edd325e1acc4ab3c7d6`
- Created: 2026-12-25T09:46:04.393Z
- Evaluator: pending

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
| AC-01 | e2e | 0 | pending |
| AC-02 | e2e | 0 | pending |
| AC-03 | e2e | 0 | pending |
| AC-04 | e2e | 0 | pending |
| AC-05 | e2e | 0 | pending |
| AC-06 | e2e | 0 | pending |
| AC-07 | e2e | 0 | pending |
| AC-08 | e2e | 0 | pending |
| AC-09 | e2e | 0 | pending |
| AC-10 | e2e | 0 | pending |
| AC-11 | e2e | 0 | pending |

### AC-01: All rooms are listed with their capacity and equipment

**Verdict:** pending — waiting for the evaluator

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

**Verdict:** pending — waiting for the evaluator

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

**Verdict:** pending — waiting for the evaluator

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

**Verdict:** pending — waiting for the evaluator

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

**Verdict:** pending — waiting for the evaluator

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

**Verdict:** pending — waiting for the evaluator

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

**Verdict:** pending — waiting for the evaluator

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

**Verdict:** pending — waiting for the evaluator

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

**Verdict:** pending — waiting for the evaluator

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

**Verdict:** pending — waiting for the evaluator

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

**Verdict:** pending — waiting for the evaluator

`node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/rooms/back-forward.spec.ts` → exit 0

```
[WebServer] ⚠ Warning: Next.js ignored pnpm-lock.yaml in /Users/aatar because it is outside the current Git repository (/Users/aatar/Desktop/Repos/room-booking).
[WebServer]  To use this directory, set `turbopack.root` in your Next.js config.
[WebServer] 

Running 1 test using 1 worker

  ✓  1 [chromium] › e2e/acceptance/rooms/back-forward.spec.ts:4:1 › going back and forward restores the list and the fields (1.5s)

  1 passed (3.5s)
```
