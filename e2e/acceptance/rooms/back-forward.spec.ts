import { expect, test } from '@playwright/test';
import { allRooms, expectRooms } from '../../helpers/rooms';

test('going back and forward restores the list and the fields', async ({ page }) => {
  const people = page.getByTestId('people-input');
  const whiteboard = page.getByTestId('equipment-whiteboard');
  await page.goto('/');
  await expectRooms(page, allRooms);
  await people.fill('8');
  await whiteboard.check();
  await page.getByTestId('filter-apply').click();
  await expectRooms(page, ['Room C', 'Room E']);

  await page.goBack();
  await expectRooms(page, allRooms);
  await expect(people).toHaveValue('');
  await expect(whiteboard).not.toBeChecked();

  await page.goForward();
  await expectRooms(page, ['Room C', 'Room E']);
  await expect(people).toHaveValue('8');
  await expect(whiteboard).toBeChecked();
});
