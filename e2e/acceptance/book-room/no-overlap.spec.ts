import { expect, test } from '@playwright/test';
import { book, booking, expectConfirmed, monday, startWith, storedBookings } from '../../helpers/bookings';

test('bookings that do not overlap are made', async ({ page }) => {
  startWith({ now: monday });
  const after = { ...booking, start: '11:00', end: '12:00' };
  const before = { ...booking, start: '09:00', end: '10:00' };
  const otherRoom = { ...booking, room: 'Room D' };
  const otherDay = { ...booking, day: '2027-03-17' };
  for (const wanted of [booking, after, before, otherRoom]) {
    await book(page, wanted);
    await expectConfirmed(page, wanted, 'Tuesday 16 March 2027');
  }
  await book(page, otherDay);
  await expectConfirmed(page, otherDay, 'Wednesday 17 March 2027');
  expect(storedBookings()).toEqual([before, booking, otherRoom, after, otherDay]);
});
