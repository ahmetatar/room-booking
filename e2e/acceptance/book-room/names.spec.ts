import { expect, test } from '@playwright/test';
import { monday, startWith } from '../../helpers/bookings';

const elements = [
  ['room-select', 'Room'],
  ['name-input', 'Your name'],
  ['title-input', 'Title'],
  ['day-input', 'Day'],
  ['start-select', 'Start'],
  ['end-select', 'End'],
  ['book-submit', 'Book room'],
  ['rooms-link', 'All rooms'],
];

test('the form can be used with assistive technology', async ({ page }) => {
  startWith({ now: monday });
  await page.goto('/book');
  for (const [id, name] of elements) await expect(page.getByTestId(id)).toHaveAccessibleName(name);
  await expect(page.getByTestId('book-submit')).toHaveRole('button');
  await expect(page.getByTestId('rooms-link')).toHaveRole('link');

  await page.getByTestId('book-submit').click();
  await expect(page.getByTestId('booking-error')).toBeVisible();
  await expect(page.getByTestId('booking-error')).toHaveRole('alert');
});
