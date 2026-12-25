import { expect, test } from '@playwright/test';
import { expectRooms } from '../../helpers/rooms';

test('an address with filters opens the narrowed list', async ({ page }) => {
  await page.goto('/?people=6&equipment=screen&equipment=whiteboard');
  await expectRooms(page, ['Room C', 'Room E']);
  await expect(page.getByTestId('people-input')).toHaveValue('6');
  await expect(page.getByTestId('equipment-screen')).toBeChecked();
  await expect(page.getByTestId('equipment-whiteboard')).toBeChecked();
  await expect(page.getByTestId('equipment-video')).not.toBeChecked();
});
