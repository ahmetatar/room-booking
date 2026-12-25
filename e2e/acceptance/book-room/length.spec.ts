import { expect, test } from '@playwright/test';
import { book, booking, expectConfirmed, expectRefused, monday, startWith, storedBookings } from '../../helpers/bookings';

for (const [start, end] of [['10:00', '10:15'], ['08:00', '12:00'], ['16:00', '20:00']]) {
  test(`${start} to ${end} is made`, async ({ page }) => {
    startWith({ now: monday });
    await book(page, { ...booking, start, end });
    await expectConfirmed(page, { ...booking, start, end }, 'Tuesday 16 March 2027');
    expect(storedBookings()).toEqual([{ ...booking, start, end }]);
  });
}

const refused = [
  { start: '10:00', end: '10:00', reason: 'The end must be after the start.' },
  { start: '10:00', end: '09:45', reason: 'The end must be after the start.' },
  { start: '08:00', end: '12:15', reason: 'A booking can be at most 4 hours long.' },
];

for (const { start, end, reason } of refused) {
  test(`${start} to ${end} is refused`, async ({ page }) => {
    startWith({ now: monday });
    await book(page, { ...booking, start, end });
    await expectRefused(page, reason);
    expect(storedBookings()).toEqual([]);
  });
}
