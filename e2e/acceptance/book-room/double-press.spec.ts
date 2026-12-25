import { expect, test } from '@playwright/test';
import { booking, expectConfirmed, fillForm, monday, startWith, storedBookings } from '../../helpers/bookings';

test('pressing the button twice makes one booking', async ({ page }) => {
  startWith({ now: monday });
  await page.goto('/book');
  await fillForm(page, booking);
  await page.getByTestId('book-submit').dblclick();
  await expectConfirmed(page, booking, 'Tuesday 16 March 2027');
  await page.waitForTimeout(1000); // the time a second request would need to replace the confirmation
  await expectConfirmed(page, booking, 'Tuesday 16 March 2027');
  expect(storedBookings()).toEqual([booking]);
});
