import { expect, test } from '@playwright/test';
import { book, booking, expectConfirmed, expectRefused, startWith, storedBookings } from '../../helpers/bookings';

// 14 March, 17:30 in New York, the zone of the server and the browser (playwright.config.ts).
const afterMidnight = '2027-03-15T00:30:10+03:00';

test('yesterday in Istanbul is refused, though it is still today elsewhere', async ({ page }) => {
  startWith({ now: afterMidnight });
  await book(page, { ...booking, day: '2027-03-14', start: '19:00', end: '20:00' });
  await expectRefused(page, 'This time has already passed.');
  expect(storedBookings()).toEqual([]);
});

test("the 30 days count from Istanbul's date", async ({ page }) => {
  startWith({ now: afterMidnight });
  const wanted = { ...booking, day: '2027-04-14' };
  await book(page, wanted);
  await expectConfirmed(page, wanted, 'Wednesday 14 April 2027');
  expect(storedBookings()).toEqual([wanted]);
});
