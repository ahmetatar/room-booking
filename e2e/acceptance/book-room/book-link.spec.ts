import { expect, test } from '@playwright/test';
import { expectFields, monday, shown, startWith } from '../../helpers/bookings';
import { allRooms, expectRooms } from '../../helpers/rooms';

test('each listed room has a link to book it', async ({ page }) => {
  startWith({ now: monday });
  await page.goto('/book'); // the dev server builds the page on its first visit, which can take long
  await page.goto('/');
  await expectRooms(page, allRooms);
  for (const [index, room] of allRooms.entries()) {
    const link = page.getByTestId('room-card').nth(index).getByTestId('book-link');
    await expect(link).toBeVisible();
    await expect(link).toHaveRole('link');
    await expect(link).toHaveAccessibleName(`Book ${room}`);
  }

  await page.getByTestId('room-card').nth(2).getByTestId('book-link').click();
  await expect(page).toHaveURL((url) => url.pathname === '/book' && url.searchParams.get('room') === 'Room C');
  await expect(shown(page, 'book-submit')).toBeVisible();
  await expectFields(page, { room: 'Room C', name: '', title: '', day: '', start: '', end: '' });

  await shown(page, 'rooms-link').click();
  await expect(page).toHaveURL((url) => url.pathname === '/');
  await expectRooms(page, allRooms);
});
