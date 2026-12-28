# Verification report — book-room

<!-- Written by acproof verify. Do not edit. -->

- Commit: `f96d9ed56c2bae0321b1762d7a4c9f80d61eb831`
- Created: 2026-12-28T10:09:52.617Z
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
| `e2e` | `208e55fa3876ba8b71e3b59c6c638c03e7ca2b3a` |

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
| AC-12 | e2e | 0 | pending |
| AC-13 | e2e | 0 | pending |
| AC-14 | e2e | 0 | pending |
| AC-15 | e2e | 0 | pending |
| AC-16 | e2e | 0 | pending |
| AC-17 | e2e | 0 | pending |
| AC-18 | e2e | 0 | pending |
| AC-19 | e2e | 0 | pending |

### AC-01: Each listed room has a link to book it

**Verdict:** pending — waiting for the evaluator

`node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/book-room/book-link.spec.ts` → exit 0

```
[WebServer] ⚠ Warning: Next.js ignored pnpm-lock.yaml in /Users/aatar because it is outside the current Git repository (/Users/aatar/Desktop/Repos/room-booking).
[WebServer]  To use this directory, set `turbopack.root` in your Next.js config.
[WebServer] 

Running 1 test using 1 worker

  ✓  1 [chromium] › e2e/acceptance/book-room/book-link.spec.ts:5:1 › each listed room has a link to book it (870ms)

  1 passed (2.4s)
```

### AC-02: A booking is made, confirmed and stored

**Verdict:** pending — waiting for the evaluator

`node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/book-room/book.spec.ts` → exit 0

```
[WebServer] ⚠ Warning: Next.js ignored pnpm-lock.yaml in /Users/aatar because it is outside the current Git repository (/Users/aatar/Desktop/Repos/room-booking).
[WebServer]  To use this directory, set `turbopack.root` in your Next.js config.
[WebServer] 

Running 1 test using 1 worker

  ✓  1 [chromium] › e2e/acceptance/book-room/book.spec.ts:4:1 › a booking is made, confirmed and stored (694ms)

  1 passed (2.2s)
```

### AC-03: A booking with something missing is refused

**Verdict:** pending — waiting for the evaluator

`node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/book-room/missing.spec.ts` → exit 0

```
[WebServer] ⚠ Warning: Next.js ignored pnpm-lock.yaml in /Users/aatar because it is outside the current Git repository (/Users/aatar/Desktop/Repos/room-booking).
[WebServer]  To use this directory, set `turbopack.root` in your Next.js config.
[WebServer] 

Running 9 tests using 1 worker

  ✓  1 [chromium] › e2e/acceptance/book-room/missing.spec.ts:16:3 › a booking without its room is refused (677ms)
  ✓  2 [chromium] › e2e/acceptance/book-room/missing.spec.ts:16:3 › a booking without its name is refused (364ms)
  ✓  3 [chromium] › e2e/acceptance/book-room/missing.spec.ts:16:3 › a booking without its name (only spaces) is refused (548ms)
  ✓  4 [chromium] › e2e/acceptance/book-room/missing.spec.ts:16:3 › a booking without its title is refused (345ms)
  ✓  5 [chromium] › e2e/acceptance/book-room/missing.spec.ts:16:3 › a booking without its title (only spaces) is refused (334ms)
  ✓  6 [chromium] › e2e/acceptance/book-room/missing.spec.ts:16:3 › a booking without its day is refused (629ms)
  ✓  7 [chromium] › e2e/acceptance/book-room/missing.spec.ts:16:3 › a booking without its start is refused (334ms)
  ✓  8 [chromium] › e2e/acceptance/book-room/missing.spec.ts:16:3 › a booking without its end is refused (533ms)
  ✓  9 [chromium] › e2e/acceptance/book-room/missing.spec.ts:24:1 › an empty form is refused with the first reason (325ms)

  9 passed (5.6s)
```

### AC-04: A booking lasts from 15 minutes to 4 hours

**Verdict:** pending — waiting for the evaluator

`node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/book-room/length.spec.ts` → exit 0

```
[WebServer] ⚠ Warning: Next.js ignored pnpm-lock.yaml in /Users/aatar because it is outside the current Git repository (/Users/aatar/Desktop/Repos/room-booking).
[WebServer]  To use this directory, set `turbopack.root` in your Next.js config.
[WebServer] 

Running 6 tests using 1 worker

  ✓  1 [chromium] › e2e/acceptance/book-room/length.spec.ts:5:3 › 10:00 to 10:15 is made (678ms)
  ✓  2 [chromium] › e2e/acceptance/book-room/length.spec.ts:5:3 › 08:00 to 12:00 is made (352ms)
  ✓  3 [chromium] › e2e/acceptance/book-room/length.spec.ts:5:3 › 16:00 to 20:00 is made (534ms)
  ✓  4 [chromium] › e2e/acceptance/book-room/length.spec.ts:20:3 › 10:00 to 10:00 is refused (608ms)
  ✓  5 [chromium] › e2e/acceptance/book-room/length.spec.ts:20:3 › 10:00 to 09:45 is refused (532ms)
  ✓  6 [chromium] › e2e/acceptance/book-room/length.spec.ts:20:3 › 08:00 to 12:15 is refused (344ms)

  6 passed (4.5s)
```

### AC-05: The form offers the rooms, a date field and the quarter hours of the day

**Verdict:** pending — waiting for the evaluator

`node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/book-room/options.spec.ts` → exit 0

```
[WebServer] ⚠ Warning: Next.js ignored pnpm-lock.yaml in /Users/aatar because it is outside the current Git repository (/Users/aatar/Desktop/Repos/room-booking).
[WebServer]  To use this directory, set `turbopack.root` in your Next.js config.
[WebServer] 

Running 1 test using 1 worker

  ✓  1 [chromium] › e2e/acceptance/book-room/options.spec.ts:20:1 › the form offers the rooms, a date field and the quarter hours of the day (597ms)

  1 passed (2.1s)
```

### AC-06: The server refuses values that break a rule

**Verdict:** pending — waiting for the evaluator

`node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/book-room/altered.spec.ts` → exit 0

```
[WebServer] ⚠ Warning: Next.js ignored pnpm-lock.yaml in /Users/aatar because it is outside the current Git repository (/Users/aatar/Desktop/Repos/room-booking).
[WebServer]  To use this directory, set `turbopack.root` in your Next.js config.
[WebServer] 

Running 16 tests using 1 worker

  ✓   1 [chromium] › e2e/acceptance/book-room/altered.spec.ts:36:3 › the server refuses the start "10:07" (end 11:00) (732ms)
  ✓   2 [chromium] › e2e/acceptance/book-room/altered.spec.ts:36:3 › the server refuses the start "07:45" (end 11:00) (536ms)
  ✓   3 [chromium] › e2e/acceptance/book-room/altered.spec.ts:36:3 › the server refuses the start "11:15" (end 11:00) (363ms)
  ✓   4 [chromium] › e2e/acceptance/book-room/altered.spec.ts:36:3 › the server refuses the start "10:xx" (end 11:00) (353ms)
  ✓   5 [chromium] › e2e/acceptance/book-room/altered.spec.ts:36:3 › the server refuses the end "10:50" (end 11:00) (380ms)
  ✓   6 [chromium] › e2e/acceptance/book-room/altered.spec.ts:36:3 › the server refuses the end "20:15" (end 11:00) (330ms)
  ✓   7 [chromium] › e2e/acceptance/book-room/altered.spec.ts:36:3 › the server refuses the end "14:15" (end 11:00) (348ms)
  ✓   8 [chromium] › e2e/acceptance/book-room/altered.spec.ts:36:3 › the server refuses the room "Room Z" (end 11:00) (332ms)
  ✓   9 [chromium] › e2e/acceptance/book-room/altered.spec.ts:36:3 › the server refuses the day "2027-02-30" (end 11:00) (348ms)
  ✓  10 [chromium] › e2e/acceptance/book-room/altered.spec.ts:36:3 › the server refuses the day "2027-03-14" (end 11:00) (347ms)
  ✓  11 [chromium] › e2e/acceptance/book-room/altered.spec.ts:36:3 › the server refuses the day "2027-04-15" (end 11:00) (617ms)
  ✓  12 [chromium] › e2e/acceptance/book-room/altered.spec.ts:36:3 › the server refuses the name "   " (end 11:00) (350ms)
  ✓  13 [chromium] › e2e/acceptance/book-room/altered.spec.ts:36:3 › the server refuses the title "   " (end 11:00) (345ms)
  ✓  14 [chromium] › e2e/acceptance/book-room/altered.spec.ts:36:3 › the server refuses the name "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa" (end 11:00) (350ms)
  ✓  15 [chromium] › e2e/acceptance/book-room/altered.spec.ts:36:3 › the server refuses the title "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa" (end 11:00) (536ms)
  ✓  16 [chromium] › e2e/acceptance/book-room/altered.spec.ts:36:3 › the server refuses the start "07:45" (end 12:15) (362ms)

  16 passed (8.2s)
```

### AC-07: A booking in the past is refused

**Verdict:** pending — waiting for the evaluator

`node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/book-room/past.spec.ts` → exit 0

```
[WebServer] ⚠ Warning: Next.js ignored pnpm-lock.yaml in /Users/aatar because it is outside the current Git repository (/Users/aatar/Desktop/Repos/room-booking).
[WebServer]  To use this directory, set `turbopack.root` in your Next.js config.
[WebServer] 

Running 4 tests using 1 worker

  ✓  1 [chromium] › e2e/acceptance/book-room/past.spec.ts:9:1 › a start earlier today is refused (673ms)
  ✓  2 [chromium] › e2e/acceptance/book-room/past.spec.ts:16:1 › the day before is refused (334ms)
  ✓  3 [chromium] › e2e/acceptance/book-room/past.spec.ts:23:1 › a start in the current minute is made (675ms)
  ✓  4 [chromium] › e2e/acceptance/book-room/past.spec.ts:32:1 › a form sent after its start is refused (522ms)

  4 passed (3.7s)
```

### AC-08: A room can be booked at most 30 days ahead

**Verdict:** pending — waiting for the evaluator

`node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/book-room/limit.spec.ts` → exit 0

```
[WebServer] ⚠ Warning: Next.js ignored pnpm-lock.yaml in /Users/aatar because it is outside the current Git repository (/Users/aatar/Desktop/Repos/room-booking).
[WebServer]  To use this directory, set `turbopack.root` in your Next.js config.
[WebServer] 

Running 2 tests using 1 worker

  ✓  1 [chromium] › e2e/acceptance/book-room/limit.spec.ts:4:1 › the 31st day ahead is refused (669ms)
  ✓  2 [chromium] › e2e/acceptance/book-room/limit.spec.ts:11:1 › the 30th day ahead is made (360ms)

  2 passed (2.5s)
```

### AC-09: Today is the date in Istanbul

**Verdict:** pending — waiting for the evaluator

`node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/book-room/istanbul.spec.ts` → exit 0

```
[WebServer] ⚠ Warning: Next.js ignored pnpm-lock.yaml in /Users/aatar because it is outside the current Git repository (/Users/aatar/Desktop/Repos/room-booking).
[WebServer]  To use this directory, set `turbopack.root` in your Next.js config.
[WebServer] 

Running 2 tests using 1 worker

  ✓  1 [chromium] › e2e/acceptance/book-room/istanbul.spec.ts:7:1 › yesterday in Istanbul is refused, though it is still today elsewhere (694ms)
  ✓  2 [chromium] › e2e/acceptance/book-room/istanbul.spec.ts:14:1 › the 30 days count from Istanbul's date (648ms)

  2 passed (2.8s)
```

### AC-10: A booking that overlaps another in the room is refused

**Verdict:** pending — waiting for the evaluator

`node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/book-room/overlap.spec.ts` → exit 0

```
[WebServer] ⚠ Warning: Next.js ignored pnpm-lock.yaml in /Users/aatar because it is outside the current Git repository (/Users/aatar/Desktop/Repos/room-booking).
[WebServer]  To use this directory, set `turbopack.root` in your Next.js config.
[WebServer] 

Running 1 test using 1 worker

  ✓  1 [chromium] › e2e/acceptance/book-room/overlap.spec.ts:16:1 › a booking that overlaps another in the room is refused (3.8s)

  1 passed (5.3s)
```

### AC-11: Bookings that do not overlap are made

**Verdict:** pending — waiting for the evaluator

`node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/book-room/no-overlap.spec.ts` → exit 0

```
[WebServer] ⚠ Warning: Next.js ignored pnpm-lock.yaml in /Users/aatar because it is outside the current Git repository (/Users/aatar/Desktop/Repos/room-booking).
[WebServer]  To use this directory, set `turbopack.root` in your Next.js config.
[WebServer] 

Running 1 test using 1 worker

  ✓  1 [chromium] › e2e/acceptance/book-room/no-overlap.spec.ts:4:1 › bookings that do not overlap are made (2.0s)

  1 passed (3.5s)
```

### AC-12: Of simultaneous overlapping bookings, exactly one is made

**Verdict:** pending — waiting for the evaluator

`node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/book-room/simultaneous.spec.ts` → exit 0

```
[WebServer] ⚠ Warning: Next.js ignored pnpm-lock.yaml in /Users/aatar because it is outside the current Git repository (/Users/aatar/Desktop/Repos/room-booking).
[WebServer]  To use this directory, set `turbopack.root` in your Next.js config.
[WebServer] 

Running 3 tests using 1 worker

  ✓  1 [chromium] › e2e/acceptance/book-room/simultaneous.spec.ts:8:3 › of five simultaneous bookings of Room A, exactly one is made (1.3s)
  ✓  2 [chromium] › e2e/acceptance/book-room/simultaneous.spec.ts:8:3 › of five simultaneous bookings of Room C, exactly one is made (900ms)
  ✓  3 [chromium] › e2e/acceptance/book-room/simultaneous.spec.ts:8:3 › of five simultaneous bookings of Room E, exactly one is made (870ms)

  3 passed (4.7s)
```

### AC-13: A refused booking can be corrected and sent again

**Verdict:** pending — waiting for the evaluator

`node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/book-room/correct.spec.ts` → exit 0

```
[WebServer] ⚠ Warning: Next.js ignored pnpm-lock.yaml in /Users/aatar because it is outside the current Git repository (/Users/aatar/Desktop/Repos/room-booking).
[WebServer]  To use this directory, set `turbopack.root` in your Next.js config.
[WebServer] 

Running 1 test using 1 worker

  ✓  1 [chromium] › e2e/acceptance/book-room/correct.spec.ts:6:1 › a refused booking can be corrected and sent again (1.3s)

  1 passed (2.8s)
```

### AC-14: An unknown room in the address chooses none

**Verdict:** pending — waiting for the evaluator

`node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/book-room/unknown-room.spec.ts` → exit 0

```
[WebServer] ⚠ Warning: Next.js ignored pnpm-lock.yaml in /Users/aatar because it is outside the current Git repository (/Users/aatar/Desktop/Repos/room-booking).
[WebServer]  To use this directory, set `turbopack.root` in your Next.js config.
[WebServer] 

Running 2 tests using 1 worker

  ✓  1 [chromium] › e2e/acceptance/book-room/unknown-room.spec.ts:5:3 › /book?room=Room+Z opens the form with no room chosen (550ms)
  ✓  2 [chromium] › e2e/acceptance/book-room/unknown-room.spec.ts:5:3 › /book opens the form with no room chosen (231ms)

  2 passed (2.3s)
```

### AC-15: Pressing the button twice makes one booking

**Verdict:** pending — waiting for the evaluator

`node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/book-room/double-press.spec.ts` → exit 0

```
[WebServer] ⚠ Warning: Next.js ignored pnpm-lock.yaml in /Users/aatar because it is outside the current Git repository (/Users/aatar/Desktop/Repos/room-booking).
[WebServer]  To use this directory, set `turbopack.root` in your Next.js config.
[WebServer] 

Running 1 test using 1 worker

  ✓  1 [chromium] › e2e/acceptance/book-room/double-press.spec.ts:4:1 › pressing the button twice makes one booking (1.7s)

  1 passed (3.2s)
```

### AC-16: The form can be used with assistive technology

**Verdict:** pending — waiting for the evaluator

`node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/book-room/names.spec.ts` → exit 0

```
[WebServer] ⚠ Warning: Next.js ignored pnpm-lock.yaml in /Users/aatar because it is outside the current Git repository (/Users/aatar/Desktop/Repos/room-booking).
[WebServer]  To use this directory, set `turbopack.root` in your Next.js config.
[WebServer] 

Running 1 test using 1 worker

  ✓  1 [chromium] › e2e/acceptance/book-room/names.spec.ts:15:1 › the form can be used with assistive technology (654ms)

  1 passed (2.1s)
```

### AC-17: Following a book link again opens a fresh form

**Verdict:** pending — waiting for the evaluator

`node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/book-room/fresh-form.spec.ts` → exit 0

```
[WebServer] ⚠ Warning: Next.js ignored pnpm-lock.yaml in /Users/aatar because it is outside the current Git repository (/Users/aatar/Desktop/Repos/room-booking).
[WebServer]  To use this directory, set `turbopack.root` in your Next.js config.
[WebServer] 

Running 1 test using 1 worker

  ✓  1 [chromium] › e2e/acceptance/book-room/fresh-form.spec.ts:16:1 › following a book link again opens a fresh form (4.0s)

  1 passed (5.5s)
```

### AC-18: A booking that breaks several rules shows the first reason

**Verdict:** pending — waiting for the evaluator

`node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/book-room/first-reason.spec.ts` → exit 0

```
[WebServer] ⚠ Warning: Next.js ignored pnpm-lock.yaml in /Users/aatar because it is outside the current Git repository (/Users/aatar/Desktop/Repos/room-booking).
[WebServer]  To use this directory, set `turbopack.root` in your Next.js config.
[WebServer] 

Running 4 tests using 1 worker

  ✓  1 [chromium] › e2e/acceptance/book-room/first-reason.spec.ts:17:3 › name and title: only the first reason is shown (957ms)
  ✓  2 [chromium] › e2e/acceptance/book-room/first-reason.spec.ts:17:3 › title and order: only the first reason is shown (628ms)
  ✓  3 [chromium] › e2e/acceptance/book-room/first-reason.spec.ts:17:3 › length and past: only the first reason is shown (329ms)
  ✓  4 [chromium] › e2e/acceptance/book-room/first-reason.spec.ts:25:1 › past and overlap: only the first reason is shown (737ms)

  4 passed (4.2s)
```

### AC-19: The name and the title have a maximum length

**Verdict:** pending — waiting for the evaluator

`node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/book-room/text-length.spec.ts` → exit 0

```
[WebServer] ⚠ Warning: Next.js ignored pnpm-lock.yaml in /Users/aatar because it is outside the current Git repository (/Users/aatar/Desktop/Repos/room-booking).
[WebServer]  To use this directory, set `turbopack.root` in your Next.js config.
[WebServer] 

Running 3 tests using 1 worker

  ✓  1 [chromium] › e2e/acceptance/book-room/text-length.spec.ts:6:1 › a name of 80 characters and a title of 100 are stored whole (963ms)
  ✓  2 [chromium] › e2e/acceptance/book-room/text-length.spec.ts:20:3 › a name of 81 characters is refused (632ms)
  ✓  3 [chromium] › e2e/acceptance/book-room/text-length.spec.ts:20:3 › a title of 101 characters is refused (384ms)

  3 passed (3.5s)
```
