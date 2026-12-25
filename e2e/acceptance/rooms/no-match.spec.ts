import { expect, test } from '@playwright/test';
import { allRooms, expectRooms } from '../../helpers/rooms';

test('a message is shown when no room matches', async ({ page }) => {
  await page.goto('/');
  await expectRooms(page, allRooms);
  await page.getByTestId('people-input').fill('21');
  await page.getByTestId('filter-apply').click();
  await expect(page.getByTestId('no-rooms')).toBeVisible();
  await expect(page.getByTestId('no-rooms')).toHaveText('No rooms match these filters.');
  await expect(page.getByTestId('room-card')).toHaveCount(0);
  await expect(page.getByTestId('people-error')).toHaveCount(0);
});
