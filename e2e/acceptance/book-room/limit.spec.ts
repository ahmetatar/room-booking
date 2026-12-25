import { expect, test } from '@playwright/test';
import { book, booking, expectConfirmed, expectRefused, monday, startWith, storedBookings } from '../../helpers/bookings';

test('the 31st day ahead is refused', async ({ page }) => {
  startWith({ now: monday });
  await book(page, { ...booking, day: '2027-04-15' });
  await expectRefused(page, 'Rooms can be booked at most 30 days ahead, until Wednesday 14 April 2027.');
  expect(storedBookings()).toEqual([]);
});

test('the 30th day ahead is made', async ({ page }) => {
  startWith({ now: monday });
  const wanted = { ...booking, day: '2027-04-14' };
  await book(page, wanted);
  await expectConfirmed(page, wanted, 'Wednesday 14 April 2027');
  expect(storedBookings()).toEqual([wanted]);
});
