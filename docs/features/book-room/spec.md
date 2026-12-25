# Book a room

## Goal

Two teams often end up in the same room, because nobody can see that it is taken. Anyone in the office can book a room for a
day and time by giving their name and a title. A room never has two bookings at the same time, and a person whose booking is
refused sees why.

## Scope

- **In:** a link to book each listed room; a form for the room, name, title, day, start and end; the time rules in Istanbul time; the 30-day limit; no overlap in a room, also for simultaneous requests; the reason when a booking is refused; a confirmation when it is made; storing bookings in the database
- **Out:** seeing the bookings of a day, cancelling or changing a booking, the calendar file, recurring bookings, login, checking the number of people against the room's capacity

## Contracts

### Rules

A booking is for one room on one day, from a start to an end time, in Istanbul time.

- Start and end are on a quarter hour, between 08:00 and 20:00: the earliest start is 08:00, the latest end 20:00.
- It lasts at least 15 minutes and at most 4 hours; both are allowed.
- Its start is not in the past. The current minute is not the past: at 11:30:40, a booking from 11:30 is allowed and one from 11:15 is not.
- Its day is at most 30 days after today's date in Istanbul; the 30th day is allowed. Every day of the week can be booked.
- It does not overlap another booking of the same room. One may start exactly when another ends.
- The name is at most 80 characters and the title at most 100, so that they fit where bookings are shown. The spaces around them do not count.

The server checks every rule when the form is sent, on the values it receives, whatever the form offers. Name and title are
stored without the spaces around them. The form's values travel in the body of a POST request as the text the fields hold:
`Room C`, `2027-03-16`, `10:00`.

### Time

"Now" is the server's clock, read through JavaScript's `Date` when the form is sent; never the browser's clock, and never SQLite's
own (`datetime('now')`). The time zone is always `Europe/Istanbul`, whatever zone the server or the browser is in.

The AC tests move the server's clock by loading `e2e/helpers/clock.mjs` into the server process (`NODE_OPTIONS=--import`), and
run the server and the browser in New York's time zone. The app has no setting for this and needs none.

### Storage

The table `bookings`, in the database at `DATABASE_PATH`, has one row per booking. It has at least these columns, all text:

| Column | Example |
|---|---|
| `room` | `Room C` |
| `name` | `Ayşe Yılmaz` |
| `title` | `Budget review` |
| `day` | `2027-03-16` |
| `start_time` | `10:00` |
| `end_time` | `11:00` |

A refused booking stores nothing.

### Address

`/book` shows the form. Its optional query parameter `room` is a room's name (`/book?room=Room+C`) and chooses that room in the
form. A name that is not in the list of rooms chooses none.

### Elements

By `data-testid`. On `/`, inside each `room-card`:

- `book-link`: a link to `/book` with that room, with the accessible name "Book Room A" (the room's own name).

On `/book`, until a booking is made:

- `room-select`: a select, "Room". Its options are "Choose a room" (empty value), then the five rooms in their order, each with the room's name as text and value.
- `name-input`: a text field, "Your name".
- `title-input`: a text field, "Title".
- `day-input`: a date field (`type="date"`), "Day".
- `start-select`: a select, "Start". Its options are "Choose a time" (empty value), then every quarter hour from 08:00 to 19:45, as `HH:MM` text and value.
- `end-select`: a select, "End". The same, from 08:15 to 20:00.
- `book-submit`: the button "Book room".
- `booking-error`: the reason the booking was refused, in `color.feedback.danger`, with the role `alert`. Present only after a refusal.

The quoted names are the fields' accessible names. All fields but the room start empty. The app shows its own messages; the
browser's validation does not hold the form back, and no field cuts off a text that is too long. After a refusal, every field still holds what the person entered. What the
person enters or presses before the page's JavaScript has loaded counts too.

Following a `book-link` always opens a fresh form: that room chosen, every other field empty, and no confirmation or refusal
left from an earlier visit.

On `/book`, in place of the form once the booking is made:

- `booking-confirmed`: holds `confirmed-room`, `confirmed-title`, `confirmed-name`, `confirmed-day` and `confirmed-time`, each with exactly the booking's value. The day is written as "Tuesday 16 March 2027", the time as "10:00–11:00" (with an en dash).

On `/book`, always:

- `rooms-link`: a link to `/`, "All rooms".

### Reasons

A refusal shows one reason: the first in this order that applies.

| Refused when | Text of `booking-error` |
|---|---|
| no room is chosen, or it is not in the list | Choose a room. |
| the name is empty or only spaces | Enter your name. |
| the name is longer than 80 characters | Your name can be at most 80 characters long. |
| the title is empty or only spaces | Enter a title. |
| the title is longer than 100 characters | The title can be at most 100 characters long. |
| the day is empty or not a real date | Choose a day. |
| the start or the end is empty or not a time | Choose a start and an end time. |
| the start or the end is not on a quarter hour | Bookings start and end on a quarter hour, such as 10:00 or 10:15. |
| the start is before 08:00 or the end after 20:00 | Bookings are between 08:00 and 20:00. |
| the end is the same as the start, or before it | The end must be after the start. |
| it is longer than 4 hours | A booking can be at most 4 hours long. |
| the start is in the past | This time has already passed. |
| the day is more than 30 days ahead | Rooms can be booked at most 30 days ahead, until Wednesday 14 April 2027. (the last day allowed) |
| it overlaps a booking of the room | Room C is already booked 10:00–11:00. (the room, and the time of the earliest booking it overlaps) |

## Edge cases and errors

- The form was opened before the start time and is sent after it: refused as past.
- It is already tomorrow in Istanbul but not yet where the server or browser is: Istanbul's date counts.
- A booking overlaps two others: the reason names the earlier one.
- The request is changed on its way, to values the form does not offer or that break a rule: the server refuses it with the reason in the table.
- The person books a room, goes back to the rooms and follows the same `book-link` again: a fresh form.
- Several people send overlapping bookings of a room at the same moment: exactly one is made, the others are refused as overlapping.
- The person presses the button twice quickly: one booking is made and the confirmation is shown, not a refusal.
- A booking breaks more than one rule: only the first reason in the table is shown.
- `room` in the address is missing or unknown: the form opens with no room chosen.

## Stop and ask

- A visible result needs a design token that `docs/design/tokens.json` does not have.
- A new dependency is needed.

## Acceptance criteria

### `AC-01` Each listed room has a link to book it

- **Type:** `e2e`
- **Tests:** `e2e/acceptance/book-room/book-link.spec.ts`
- **Run:** `node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/book-room/book-link.spec.ts`

**Given** the home page is open

**When** the person follows the `book-link` of Room C

**Then** `/book` opens with Room C chosen in `room-select`, and the name, title, day, start and end empty

**And** each of the five rooms has a `book-link` named "Book" and the room's name, and `rooms-link` leads back to `/`

### `AC-02` A booking is made, confirmed and stored

- **Type:** `e2e`
- **Tests:** `e2e/acceptance/book-room/book.spec.ts`
- **Run:** `node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/book-room/book.spec.ts`

**Given** no bookings, and it is Monday 15 March 2027, 11:30 in Istanbul

**When** a person books Room C as "Ayşe Yılmaz", titled "Bütçe görüşmesi", on 16 March 2027 from 10:00 to 11:00, with spaces around the name and the title

**Then** the form is replaced by `booking-confirmed` with Room C, the title, the name, "Tuesday 16 March 2027" and "10:00–11:00"

**And** the `bookings` table holds exactly that booking, without the spaces around the name and the title

### `AC-03` A booking with something missing is refused

- **Type:** `e2e`
- **Tests:** `e2e/acceptance/book-room/missing.spec.ts`
- **Run:** `node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/book-room/missing.spec.ts`

**Given** the form is filled correctly, except that one of these is missing: the room, the name, the title, the day, the start, the end; or the name or the title is only spaces

**When** the person presses `book-submit`

**Then** `booking-error` shows the reason for the missing thing from the Reasons table, and nothing is stored

**And** with everything missing, it shows "Choose a room."

### `AC-04` A booking lasts from 15 minutes to 4 hours

- **Type:** `e2e`
- **Tests:** `e2e/acceptance/book-room/length.spec.ts`
- **Run:** `node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/book-room/length.spec.ts`

**Given** no bookings

**When** a person books from 10:00 to 10:15, from 08:00 to 12:00, or from 16:00 to 20:00

**Then** the booking is made

**And** from 10:00 to 10:00 or from 10:00 to 09:45 it is refused with "The end must be after the start.", from 08:00 to 12:15 with "A booking can be at most 4 hours long.", and nothing is stored

### `AC-05` The form offers the rooms, a date field and the quarter hours of the day

- **Type:** `e2e`
- **Tests:** `e2e/acceptance/book-room/options.spec.ts`
- **Run:** `node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/book-room/options.spec.ts`

**Given** no bookings

**When** a person opens `/book`

**Then** `room-select` offers "Choose a room" and the five rooms in their order

**And** `start-select` offers "Choose a time" and the 48 quarter hours from 08:00 to 19:45, and `end-select` "Choose a time" and the 48 from 08:15 to 20:00

**And** `day-input` is a date field

### `AC-06` The server refuses values that break a rule

- **Type:** `e2e`
- **Tests:** `e2e/acceptance/book-room/altered.spec.ts`
- **Run:** `node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/book-room/altered.spec.ts`

**Given** the form is filled correctly for Room C on 16 March 2027 from 10:00 to 11:00, and the request is changed on its way to the server

**When** the server receives instead the start 10:07, 07:45, 11:15 or "10:xx", the end 10:50, 20:15 or 14:15, the room "Room Z", the day 2027-02-30, 2027-03-14 or 2027-04-15, a name or a title of only spaces, a name of 81 characters, a title of 101, or the start 07:45 with the end 12:15

**Then** `booking-error` shows the reason for that value from the Reasons table, and nothing is stored

### `AC-07` A booking in the past is refused

- **Type:** `e2e`
- **Tests:** `e2e/acceptance/book-room/past.spec.ts`
- **Run:** `node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/book-room/past.spec.ts`

**Given** it is Monday 15 March 2027, 11:30 in Istanbul

**When** a person books that day from 11:15, or the day before

**Then** it is refused with "This time has already passed." and nothing is stored

**And** a booking that day from 11:30 is made

**And** a form filled at 11:30 for 11:45 and sent at 11:46 is refused with the same reason

### `AC-08` A room can be booked at most 30 days ahead

- **Type:** `e2e`
- **Tests:** `e2e/acceptance/book-room/limit.spec.ts`
- **Run:** `node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/book-room/limit.spec.ts`

**Given** it is Monday 15 March 2027, 11:30 in Istanbul

**When** a person books a room on 15 April 2027

**Then** it is refused with "Rooms can be booked at most 30 days ahead, until Wednesday 14 April 2027." and nothing is stored

**And** a booking on 14 April 2027 is made

### `AC-09` Today is the date in Istanbul

- **Type:** `e2e`
- **Tests:** `e2e/acceptance/book-room/istanbul.spec.ts`
- **Run:** `node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/book-room/istanbul.spec.ts`

**Given** it is 00:30 on Monday 15 March 2027 in Istanbul, and still Sunday 14 March in the time zone of the server and the browser

**When** a person books a room on 14 March from 19:00 to 20:00

**Then** it is refused with "This time has already passed."

**And** a booking on 14 April 2027, 30 days after the 15th, is made and confirmed as "Wednesday 14 April 2027", "10:00–11:00"

### `AC-10` A booking that overlaps another in the room is refused

- **Type:** `e2e`
- **Tests:** `e2e/acceptance/book-room/overlap.spec.ts`
- **Run:** `node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/book-room/overlap.spec.ts`

**Given** another person has booked Room C on 16 March 2027 from 10:00 to 11:00 and from 11:30 to 12:30

**When** a person books Room C that day from 10:00 to 11:00, 09:30 to 10:15, 10:45 to 11:15, 10:15 to 10:45, or 09:00 to 13:00

**Then** it is refused with "Room C is already booked 10:00–11:00."

**And** from 12:00 to 13:00 it is refused with "Room C is already booked 11:30–12:30."

**And** only the two first bookings are stored

### `AC-11` Bookings that do not overlap are made

- **Type:** `e2e`
- **Tests:** `e2e/acceptance/book-room/no-overlap.spec.ts`
- **Run:** `node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/book-room/no-overlap.spec.ts`

**Given** Room C is booked on 16 March 2027 from 10:00 to 11:00

**When** people book Room C that day from 11:00 to 12:00 and from 09:00 to 10:00, Room D that day from 10:00 to 11:00, and Room C on 17 March from 10:00 to 11:00

**Then** every one of them is made, and all five bookings are stored

### `AC-12` Of simultaneous overlapping bookings, exactly one is made

- **Type:** `e2e`
- **Tests:** `e2e/acceptance/book-room/simultaneous.spec.ts`
- **Run:** `node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/book-room/simultaneous.spec.ts`

**Given** five people each have the form filled for the same room and day, with times that all overlap each other

**When** they all press `book-submit` at the same moment

**Then** exactly one sees `booking-confirmed`, and the other four are refused because the room is already booked at the confirmed booking's time

**And** only the confirmed booking is stored

### `AC-13` A refused booking can be corrected and sent again

- **Type:** `e2e`
- **Tests:** `e2e/acceptance/book-room/correct.spec.ts`
- **Run:** `node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/book-room/correct.spec.ts`

**Given** Room C is booked on 16 March 2027 from 10:00 to 11:00

**When** a person fills the form for the same time and presses `book-submit`

**Then** `booking-error` is shown in `color.feedback.danger`, and the room, name, title, day, start and end still hold what the person entered

**And** after changing only the start to 11:00 and the end to 12:00 and pressing `book-submit` again, the booking is made and `booking-error` is gone

### `AC-14` An unknown room in the address chooses none

- **Type:** `e2e`
- **Tests:** `e2e/acceptance/book-room/unknown-room.spec.ts`
- **Run:** `node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/book-room/unknown-room.spec.ts`

**Given** the address `/book?room=Room+Z`, or `/book` without a room

**When** a person opens it

**Then** the form is shown with "Choose a room" in `room-select`, and no `booking-error`

### `AC-15` Pressing the button twice makes one booking

- **Type:** `e2e`
- **Tests:** `e2e/acceptance/book-room/double-press.spec.ts`
- **Run:** `node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/book-room/double-press.spec.ts`

**Given** the form is filled correctly

**When** the person double-clicks `book-submit`

**Then** `booking-confirmed` is shown, with no `booking-error`, and exactly one booking is stored

### `AC-16` The form can be used with assistive technology

- **Type:** `e2e`
- **Tests:** `e2e/acceptance/book-room/names.spec.ts`
- **Run:** `node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/book-room/names.spec.ts`

**Given** the form is open

**When** a person uses it with a screen reader

**Then** the fields are announced as "Room", "Your name", "Title", "Day", "Start" and "End", the button as "Book room" and the link as "All rooms"

**And** when a booking is refused, the reason is announced: `booking-error` has the role `alert`

### `AC-17` Following a book link again opens a fresh form

- **Type:** `e2e`
- **Tests:** `e2e/acceptance/book-room/fresh-form.spec.ts`
- **Run:** `node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/book-room/fresh-form.spec.ts`

**Given** a person followed the `book-link` of Room C, and either made a booking or was refused one

**When** the person follows `rooms-link`, and then the `book-link` of Room C again

**Then** the form is shown with Room C chosen, the name, title, day, start and end empty, and neither `booking-confirmed` nor `booking-error`

**And** a second booking can be made in it

### `AC-18` A booking that breaks several rules shows the first reason

- **Type:** `e2e`
- **Tests:** `e2e/acceptance/book-room/first-reason.spec.ts`
- **Run:** `node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/book-room/first-reason.spec.ts`

**Given** it is Monday 15 March 2027, 11:30 in Istanbul

**When** a person sends a form without a name and a title, one without a title whose end is before its start, or one for the day before from 08:00 to 12:15

**Then** `booking-error` shows only "Enter your name.", "Enter a title." or "A booking can be at most 4 hours long.", in that order

**And** when Room C was booked that day from 11:45 to 12:45, and at 11:50 a person sends a form for the same time, it shows only "This time has already passed."

### `AC-19` The name and the title have a maximum length

- **Type:** `e2e`
- **Tests:** `e2e/acceptance/book-room/text-length.spec.ts`
- **Run:** `node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/book-room/text-length.spec.ts`

**Given** no bookings

**When** a person books with a name of 80 characters and a title of 100, with spaces around both

**Then** the booking is made, and stored with the whole name and title

**And** with a name of 81 characters it is refused with "Your name can be at most 80 characters long.", with a title of 101 characters with "The title can be at most 100 characters long.", the field still holds the whole text, and nothing is stored
