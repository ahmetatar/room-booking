import { expect, test, type Page } from '@playwright/test';
import { allRooms, expectRooms, tokenColor } from '../../helpers/rooms';

async function expectRefused(page: Page, people: string) {
  const error = page.getByTestId('people-error');
  await expect(error).toBeVisible();
  await expect(error).toHaveText('Enter a whole number of people, 1 or more.');
  await expect(error).toHaveCSS('color', await tokenColor(page, '--color-feedback-danger'));
  await expectRooms(page, ['Room B', 'Room C', 'Room E']);
  await expect(page.getByTestId('people-input')).toHaveValue(people);
}

for (const people of ['0', '-1', '2.5', '6.0', '1e1', 'abc']) {
  test(`${people} people is refused`, async ({ page }) => {
    await page.goto('/');
    await expectRooms(page, allRooms);
    await page.getByTestId('people-input').fill(people);
    await page.getByTestId('equipment-whiteboard').check();
    await page.getByTestId('filter-apply').click();
    await expectRefused(page, people);
  });
}

test('text in the address instead of a number is refused', async ({ page }) => {
  await page.goto('/?people=abc&equipment=whiteboard');
  await expectRefused(page, 'abc');
});
