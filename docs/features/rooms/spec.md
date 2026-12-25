# See and filter the rooms

## Goal

Today people walk around the office to learn which rooms there are and what is in them. Anyone who opens the app sees every
meeting room with its capacity and equipment, and can narrow the list to the rooms that fit their number of people and have
the equipment they need.

## Scope

- **In:** the fixed list of five sample rooms on the home page, each with its name, capacity and equipment; narrowing the list by number of people and by needed equipment, alone or together; filters kept in the page's address; a message when no room matches and when the number of people is not valid
- **Out:** adding or editing rooms in the app, the office's real room list, showing whether a room is free, booking

## Contracts

### Rooms

The list comes with the app, in the code. It is always shown in this order:

| Room | Capacity text | Equipment texts, in this order |
|---|---|---|
| Room A | 4 people | Screen |
| Room B | 6 people | Whiteboard |
| Room C | 8 people | Screen, Whiteboard |
| Room D | 12 people | Screen, Video conferencing |
| Room E | 20 people | Screen, Whiteboard, Video conferencing |

### Address

The home page, `/`, shows the rooms. Its filters are query parameters, all optional:

- `people`: a whole number, 1 or more, written with the digits 0-9 only. A room matches when its capacity is that number or more. Missing or empty means no limit.
- `equipment`: `screen`, `whiteboard` or `video`, repeated for more than one (`/?people=6&equipment=screen&equipment=whiteboard`). A room matches when it has all of them. Missing means no equipment is needed.

A room is listed when it matches both.

### Elements

By `data-testid`, on `/`:

- `room-card`: one per listed room. Inside it: `room-name`, `room-capacity`, and one `room-equipment` per piece of equipment, each with exactly the text in the table above.
- `people-input`: a text field with a numeric keyboard (`type="text"`, `inputmode="numeric"`), with the accessible name "Number of people".
- `equipment-screen`, `equipment-whiteboard`, `equipment-video`: checkboxes, with the accessible names "Screen", "Whiteboard" and "Video conferencing".
- `filter-apply`: the button "Show rooms". The list changes when it is pressed, not while the person types; pressing it puts the filters in the address.
- `no-rooms`: the text "No rooms match these filters.", present only when no room is listed.
- `people-error`: the text "Enter a whole number of people, 1 or more.", in `color.feedback.danger`, present only when `people` is not valid. The app shows this message itself; the browser's own validation does not hold the form back.

The fields always show the filters in the address: after `filter-apply` is pressed, after going back or forward in the
browser, and for a `people` value that is not valid, which is shown as it was entered. Until `filter-apply` is pressed they
also hold what the person has changed. Pressing it applies what the fields show, also for a change made before the page's
JavaScript has loaded.

## Edge cases and errors

- A room whose capacity equals the number of people matches.
- The number of people is larger than every room: no room is listed and `no-rooms` is shown.
- `people` is not valid (`0`, `-1`, `2.5`, `6.0`, `1e1`, `abc`): `people-error` is shown, and the list is narrowed by the equipment only.
- `equipment` has a value that is not in the list above: that value is ignored.
- Every filter is removed: all rooms are listed again.
- The person goes back or forward in the browser: the list and the fields follow the address.

## Stop and ask

- A visible result needs a design token that `docs/design/tokens.json` does not have.

## Acceptance criteria

### `AC-01` All rooms are listed with their capacity and equipment

- **Type:** `e2e`
- **Tests:** `e2e/acceptance/rooms/list.spec.ts`
- **Run:** `node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/rooms/list.spec.ts`

**Given** no filter is set

**When** a person opens `/`

**Then** five `room-card` elements are shown, in the order of the Rooms table, each with the name, capacity text and equipment texts of its row and no others

**And** neither `no-rooms` nor `people-error` is present

### `AC-02` The list is narrowed by number of people

- **Type:** `e2e`
- **Tests:** `e2e/acceptance/rooms/filter-people.spec.ts`
- **Run:** `node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/rooms/filter-people.spec.ts`

**Given** the home page is open with no filter

**When** the person enters 8 in `people-input`, and then presses `filter-apply`

**Then** before the press, all five rooms are still listed and the address has no `people`

**And** after it, Room C (exactly 8 people), Room D and Room E are listed, and no other room

**And** the address has `people=8` and `people-input` still shows 8

### `AC-03` The list is narrowed to rooms with all the needed equipment

- **Type:** `e2e`
- **Tests:** `e2e/acceptance/rooms/filter-equipment.spec.ts`
- **Run:** `node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/rooms/filter-equipment.spec.ts`

**Given** the home page is open with no filter

**When** the person checks one or more of the equipment checkboxes, and then presses `filter-apply`

**Then** before the press, all five rooms are still listed and the address has no `equipment`

**And** after it, only the rooms that have all of the checked equipment are listed: for Screen, Rooms A, C, D and E; for Whiteboard, Rooms B, C and E; for Video conferencing, Rooms D and E; for Screen and Whiteboard, Rooms C and E; for all three, Room E

**And** the address has one `equipment` parameter for each checked box, and exactly those boxes are still checked

### `AC-04` Number of people and equipment narrow the list together

- **Type:** `e2e`
- **Tests:** `e2e/acceptance/rooms/filter-combined.spec.ts`
- **Run:** `node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/rooms/filter-combined.spec.ts`

**Given** the home page is open with no filter

**When** the person enters 10, checks Screen and Whiteboard, and presses `filter-apply`

**Then** only Room E is listed

### `AC-05` An address with filters opens the narrowed list

- **Type:** `e2e`
- **Tests:** `e2e/acceptance/rooms/filter-link.spec.ts`
- **Run:** `node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/rooms/filter-link.spec.ts`

**Given** the address `/?people=6&equipment=screen&equipment=whiteboard`

**When** a person opens it

**Then** only Rooms C and E are listed

**And** `people-input` shows 6, `equipment-screen` and `equipment-whiteboard` are checked, and `equipment-video` is not

### `AC-06` Removing the filters lists all rooms again

- **Type:** `e2e`
- **Tests:** `e2e/acceptance/rooms/filter-removed.spec.ts`
- **Run:** `node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/rooms/filter-removed.spec.ts`

**Given** the home page is open with `people=10` and `equipment=video`, listing only Rooms D and E

**When** the person empties `people-input`, unchecks `equipment-video` and presses `filter-apply`

**Then** all five rooms are listed, in the order of the Rooms table

**And** `people-error` is not present

### `AC-07` A message is shown when no room matches

- **Type:** `e2e`
- **Tests:** `e2e/acceptance/rooms/no-match.spec.ts`
- **Run:** `node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/rooms/no-match.spec.ts`

**Given** the home page is open with no filter

**When** the person enters 21 and presses `filter-apply`

**Then** no room is listed and `no-rooms` shows "No rooms match these filters."

**And** `people-error` is not present

### `AC-08` A number of people that is not valid is refused with the reason

- **Type:** `e2e`
- **Tests:** `e2e/acceptance/rooms/invalid-people.spec.ts`
- **Run:** `node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/rooms/invalid-people.spec.ts`

**Given** the home page is open with `equipment-whiteboard` checked

**When** the person enters 0, -1, 2.5, 6.0, 1e1 or abc and presses `filter-apply`, or opens the address `/?people=abc&equipment=whiteboard`

**Then** `people-error` shows "Enter a whole number of people, 1 or more." in `color.feedback.danger`

**And** the list is narrowed by the equipment only, Rooms B, C and E, and `people-input` shows the value as it was entered

### `AC-09` Unknown equipment in the address is ignored

- **Type:** `e2e`
- **Tests:** `e2e/acceptance/rooms/unknown-equipment.spec.ts`
- **Run:** `node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/rooms/unknown-equipment.spec.ts`

**Given** the address `/?equipment=projector&equipment=video`

**When** a person opens it

**Then** Rooms D and E are listed, as for `video` alone

### `AC-10` The filter fields have names for assistive technology

- **Type:** `e2e`
- **Tests:** `e2e/acceptance/rooms/field-names.spec.ts`
- **Run:** `node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/rooms/field-names.spec.ts`

**Given** no filter is set

**When** a person opens `/` with a screen reader

**Then** `people-input` is announced as "Number of people", the checkboxes as "Screen", "Whiteboard" and "Video conferencing", and `filter-apply` as the button "Show rooms"

### `AC-11` Going back and forward restores the list and the fields

- **Type:** `e2e`
- **Tests:** `e2e/acceptance/rooms/back-forward.spec.ts`
- **Run:** `node_modules/.bin/playwright test -c e2e/playwright.config.ts e2e/acceptance/rooms/back-forward.spec.ts`

**Given** from the home page with no filter, the person entered 8, checked Whiteboard and pressed `filter-apply`, listing only Rooms C and E

**When** the person goes back in the browser, and then forward

**Then** after going back, all five rooms are listed, `people-input` is empty and `equipment-whiteboard` is not checked

**And** after going forward, only Rooms C and E are listed, `people-input` shows 8 and `equipment-whiteboard` is checked
