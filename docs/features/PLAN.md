# Plan

## Intent

A small web app for our office to book meeting rooms. Today people ask around or
walk to the room to see if it is free, and two teams often end up in the same room.

Anyone in the office can open the app and see the rooms, with each room's capacity
and equipment (screen, whiteboard, video conferencing). They can narrow the list to
rooms that fit their number of people and have the equipment they need.

They book a room by giving their name, a title, a day, and a start and end time.
A room can never have two bookings at the same time, even if two people press the
button at the same moment. One booking may start exactly when another ends. Bookings
are on quarter hours, at least 15 minutes and at most 4 hours, between 08:00 and
20:00 on a single day, and never in the past. When a booking is refused, the person
sees why.

For any day, they can see all rooms side by side with their bookings, so a free slot
is easy to spot. A booking that has not started yet can be cancelled, and its slot
becomes free again. A booking can be downloaded as a calendar file that opens in
Apple Calendar.

The office is in Istanbul and all times are Istanbul time. The list of rooms is fixed
and comes with the app. There is no login: anyone can book, and anyone can cancel.
No emails, no recurring bookings, no admin screens.

Answers to the open questions (2026-12-25):

- The app's text is in English.
- A room can be booked at most 30 days ahead of today; a later day is refused with the reason.
- The app comes with a sample list of rooms for now; the office's real list replaces it later.

## Features

### `rooms` See and filter the rooms

The fixed list of rooms that comes with the app, each with its capacity and equipment (screen, whiteboard, video
conferencing). The list can be narrowed by number of people and needed equipment.

The sample list:

| Room | Capacity | Equipment |
|---|---|---|
| Room A | 4 | screen |
| Room B | 6 | whiteboard |
| Room C | 8 | screen, whiteboard |
| Room D | 12 | screen, video conferencing |
| Room E | 20 | screen, whiteboard, video conferencing |

### `book-room` Book a room

- **Depends:** `rooms`

A form takes a name, a title, a day, and a start and end time, and stores the booking. Enforces the time rules in
Istanbul time, the 30-day limit, and no overlap in a room, also for simultaneous requests. A refused booking says why.

### `day-view` See a day's bookings for all rooms

- **Depends:** `rooms`, `book-room`

For any chosen day, all rooms side by side with their bookings between 08:00 and 20:00, so free slots are easy to spot.

### `cancel-booking` Cancel a booking

- **Depends:** `book-room`, `day-view`

From the day view, anyone can cancel a booking that has not started yet; its slot becomes free and can be booked again.
A booking that has started cannot be cancelled.

### `calendar-file` Download a booking as a calendar file

- **Depends:** `book-room`, `day-view`

From the day view, a booking downloads as an `.ics` file that opens in Apple Calendar with the right title, room and
Istanbul time.

### `end-to-end` End-to-end flows

- **Depends:** `rooms`, `book-room`, `day-view`, `cancel-booking`, `calendar-file`

The flows across features: filter the rooms, book one, see it in the day view, download its calendar file, cancel it,
and book the freed slot again.
