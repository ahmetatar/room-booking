import { expect, test } from '@playwright/test';
import { allRooms, expectRooms } from '../../helpers/rooms';

test('removing the filters lists all rooms again', async ({ page }) => {
  await page.goto('/?people=10&equipment=video');
  await expectRooms(page, ['Room D', 'Room E']);
  await page.getByTestId('people-input').fill('');
  await page.getByTestId('equipment-video').uncheck();
  await page.getByTestId('filter-apply').click();
  await expectRooms(page, allRooms);
  await expect(page.getByTestId('people-error')).toHaveCount(0);
});
