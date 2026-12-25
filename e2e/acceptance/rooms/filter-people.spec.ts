import { expect, test } from '@playwright/test';
import { addressValues, allRooms, expectNotYetFiltered, expectRooms } from '../../helpers/rooms';

test('the list is narrowed by number of people', async ({ page }) => {
  await page.goto('/');
  await expectRooms(page, allRooms);
  await page.getByTestId('people-input').fill('8');
  await expectNotYetFiltered(page);
  await page.getByTestId('filter-apply').click();
  await expectRooms(page, ['Room C', 'Room D', 'Room E']);
  await expect.poll(() => addressValues(page, 'people')).toEqual(['8']);
  await expect(page.getByTestId('people-input')).toHaveValue('8');
});
