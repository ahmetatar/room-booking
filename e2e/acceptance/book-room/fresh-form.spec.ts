import { expect, test, type Page } from '@playwright/test';
import {
  booking, expectConfirmed, expectFields, expectRefused, fillForm, monday, shown, startWith, storedBookings,
} from '../../helpers/bookings';

const empty = { room: 'Room C', name: '', title: '', day: '', start: '', end: '' };

async function followBookLink(page: Page) {
  await shown(page, 'room-card').nth(2).getByTestId('book-link').click();
  await expect(shown(page, 'book-submit')).toBeVisible();
  await expectFields(page, empty);
  await expect(shown(page, 'booking-confirmed')).toHaveCount(0);
  await expect(shown(page, 'booking-error')).toHaveCount(0);
}

test('following a book link again opens a fresh form', async ({ page }) => {
  startWith({ now: monday });
  await page.goto('/book'); // the dev server builds the page on its first visit, which can take long
  await page.goto('/');

  await followBookLink(page);
  await fillForm(page, booking);
  await shown(page, 'book-submit').click();
  await expectConfirmed(page, booking, 'Tuesday 16 March 2027');

  await shown(page, 'rooms-link').click();
  await followBookLink(page);
  await fillForm(page, booking);
  await shown(page, 'book-submit').click();
  await expectRefused(page, 'Room C is already booked 10:00–11:00.');

  await shown(page, 'rooms-link').click();
  await followBookLink(page);
  const second = { ...booking, start: '11:00', end: '12:00' };
  await fillForm(page, second);
  await shown(page, 'book-submit').click();
  await expectConfirmed(page, second, 'Tuesday 16 March 2027');
  expect(storedBookings()).toEqual([booking, second]);
});
