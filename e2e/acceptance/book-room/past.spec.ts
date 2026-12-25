import { expect, test } from '@playwright/test';
import {
  book, booking, expectConfirmed, expectRefused, fillForm, monday, setNow, startWith, storedBookings,
} from '../../helpers/bookings';

const today = '2027-03-15';
const passed = 'This time has already passed.';

test('a start earlier today is refused', async ({ page }) => {
  startWith({ now: monday });
  await book(page, { ...booking, day: today, start: '11:15', end: '12:15' });
  await expectRefused(page, passed);
  expect(storedBookings()).toEqual([]);
});

test('the day before is refused', async ({ page }) => {
  startWith({ now: monday });
  await book(page, { ...booking, day: '2027-03-14', start: '15:00', end: '16:00' });
  await expectRefused(page, passed);
  expect(storedBookings()).toEqual([]);
});

test('a start in the current minute is made', async ({ page }) => {
  await page.goto('/book'); // the first load can take long; the minute starts after it
  startWith({ now: monday });
  const wanted = { ...booking, day: today, start: '11:30', end: '12:30' };
  await book(page, wanted);
  await expectConfirmed(page, wanted, 'Monday 15 March 2027');
  expect(storedBookings()).toEqual([wanted]);
});

test('a form sent after its start is refused', async ({ page }) => {
  startWith({ now: monday });
  await page.goto('/book');
  await fillForm(page, { ...booking, day: today, start: '11:45', end: '12:45' });
  setNow('2027-03-15T11:46:00+03:00');
  await page.getByTestId('book-submit').click();
  await expectRefused(page, passed);
  expect(storedBookings()).toEqual([]);
});
