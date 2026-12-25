import { expect, test } from '@playwright/test';
import { allRooms, expectRooms } from '../../helpers/rooms';

test('number of people and equipment narrow the list together', async ({ page }) => {
  await page.goto('/');
  await expectRooms(page, allRooms);
  await page.getByTestId('people-input').fill('10');
  await page.getByTestId('equipment-screen').check();
  await page.getByTestId('equipment-whiteboard').check();
  await page.getByTestId('filter-apply').click();
  await expectRooms(page, ['Room E']);
});
