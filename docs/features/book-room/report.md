# Verification report — book-room

<!-- Written by acproof verify. Do not edit. -->

- Commit: `f96d9ed56c2bae0321b1762d7a4c9f80d61eb831`
- Created: 2026-12-28T10:09:52.617Z
- Evaluator: ran 2026-12-28T10:15:36.620Z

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
| AC-12 | e2e | 0 | pass |
| AC-13 | e2e | 0 | pass |
| AC-14 | e2e | 0 | pass |
| AC-15 | e2e | 0 | pass |
| AC-16 | e2e | 0 | pass |
| AC-17 | e2e | 0 | pass |
| AC-18 | e2e | 0 | pass |
| AC-19 | e2e | 0 | pass |

### AC-01: Each listed room has a link to book it

**Verdict:** pass — Dropping the room from the link fails the test. In the running app the links of a filtered list (Rooms D and E) carried their own room, and Room D's opened /book with it chosen and every other field empty.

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

**Verdict:** pass — Leaving out the insert fails the test. In the app a Room E booking with HTML, quotes, emoji and a tab around the title was confirmed and stored exactly, trimmed; a booking also survived a server restart.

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

**Verdict:** pass — Removing the empty-name check fails the test. In the app, names and titles of non-breaking spaces and several missing fields at once gave the right first reason, with nothing stored.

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

**Verdict:** pass — A maximum of 5 hours fails the test. In the app 19:45-20:00 and 13:30-17:30 were made; 13:30-17:45 and 19:45-08:15 were refused with the right reasons.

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

**Verdict:** pass — An extra 08:00 in the end list fails the test, which compares every option's text and value in order and the date type. The code computes the quarter hours with no test-specific branch.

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

**Verdict:** pass — Removing the opening-hours check fails the test. With 10:00-11:00 taken, 28 direct POSTs (including the days 02027-03-16 and 002027-03-16 that got through before, odd times, room spellings and missing fields) were all refused with the table's reason, and only the first booking was stored.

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

**Verdict:** pass — Removing the past rule fails the test. In the app a start of 11:45 was made at 11:45:55 and refused with 'This time has already passed.' at 11:46:00.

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

**Verdict:** pass — A limit of 31 days fails the test. In the app the limit also held across a year end (19 January 2028 made, 20 January refused, from 20 December 2027) and a leap February, naming the right last day.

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

**Verdict:** pass — Using the server's own zone fails both tests. With the server and browser in New York, 15 April was refused at 23:59:40 on 15 March in Istanbul and made at 00:00:05 on the 16th.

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

**Verdict:** pass — Removing the overlap check fails the test. In the app 10:45-11:00, 08:00-10:15 and 10:30-14:15 were refused naming 10:00-11:00, the earliest though stored later, and an overlap was still refused after a server restart.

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

**Verdict:** pass — Counting touching times as an overlap fails the test. In the app 11:00-14:00 between two bookings, 15:00-15:15 right after one, and Room B at Room C's time were all made and stored.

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

**Verdict:** pass — Removing the overlap check fails the test with five stored. In the app, three rounds of 12 simultaneous overlapping bookings each gave one confirmation, one stored row, and refusals naming the confirmed time.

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

**Verdict:** pass — Resetting the form on sending fails the test. In the app all fields kept the entered text, also after a second refusal and with JavaScript blocked; the error had the token's color in light and dark, and changing the room then made the booking.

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

**Verdict:** pass — Falling back to Room A fails the test. In the app an empty, wrongly cased, repeated and HTML room in the address each chose none, with no booking-error.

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

**Verdict:** pass — Removing the guards fails the test. In the app triple clicks at three speeds, Enter pressed twice, and a double click with the page's scripts blocked each gave the confirmation and one stored row.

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

**Verdict:** pass — Removing the alert role fails the test, which checks every name and the button, link and alert roles. The running form's accessibility tree showed the specified names.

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

**Verdict:** pass — Client-side navigation in place of the full load fails the test. In the app the form was also fresh after text that was never sent, and after going back to a confirmation and forward again.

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

**Verdict:** pass — Checking the title before the name fails the test. In the app 10:01-10:02, 08:00-20:00 over a booking and 00:00-08:15 each gave only the first reason in the table's order.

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

**Verdict:** pass — A maximum of 81 for the name fails the test. In the app 80 emoji were accepted as a name and 81 refused, and refused names of 81 emoji and 5000 letters stayed whole in the field.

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
