import { expect, test } from '@playwright/test';
import { book, booking, expectRefused, monday, startWith, storedBookings } from '../../helpers/bookings';

const cases = [
  { missing: 'room', fields: { room: '' }, reason: 'Choose a room.' },
  { missing: 'name', fields: { name: '' }, reason: 'Enter your name.' },
  { missing: 'name (only spaces)', fields: { name: '   ' }, reason: 'Enter your name.' },
  { missing: 'title', fields: { title: '' }, reason: 'Enter a title.' },
  { missing: 'title (only spaces)', fields: { title: '   ' }, reason: 'Enter a title.' },
  { missing: 'day', fields: { day: '' }, reason: 'Choose a day.' },
  { missing: 'start', fields: { start: '' }, reason: 'Choose a start and an end time.' },
  { missing: 'end', fields: { end: '' }, reason: 'Choose a start and an end time.' },
];

for (const { missing, fields, reason } of cases) {
  test(`a booking without its ${missing} is refused`, async ({ page }) => {
    startWith({ now: monday });
    await book(page, { ...booking, ...fields });
    await expectRefused(page, reason);
    expect(storedBookings()).toEqual([]);
  });
}

test('an empty form is refused with the first reason', async ({ page }) => {
  startWith({ now: monday });
  await book(page, {});
  await expectRefused(page, 'Choose a room.');
  expect(storedBookings()).toEqual([]);
});
