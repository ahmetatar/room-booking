import { expect, test } from '@playwright/test';
import { monday, startWith } from '../../helpers/bookings';

for (const address of ['/book?room=Room+Z', '/book']) {
  test(`${address} opens the form with no room chosen`, async ({ page }) => {
    startWith({ now: monday });
    await page.goto(address);
    await expect(page.getByTestId('book-submit')).toBeVisible();
    await expect(page.getByTestId('room-select')).toHaveValue('');
    await expect(page.getByTestId('room-select').locator('option:checked')).toHaveText('Choose a room');
    await expect(page.getByTestId('booking-error')).toHaveCount(0);
  });
}
