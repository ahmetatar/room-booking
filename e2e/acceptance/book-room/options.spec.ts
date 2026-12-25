import { expect, test, type Page } from '@playwright/test';
import { monday, startWith } from '../../helpers/bookings';
import { allRooms } from '../../helpers/rooms';

/** 08:00, 08:15 ... 20:00 */
const quarters = Array.from({ length: 49 }, (_, index) => {
  const minutes = 8 * 60 + index * 15;
  return `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
});

async function expectOptions(page: Page, id: string, empty: string, values: string[]) {
  const options = page.getByTestId(id).locator('option');
  await expect(options).toHaveText([empty, ...values]);
  expect(await options.evaluateAll((all) => all.map((option) => (option as HTMLOptionElement).value))).toEqual([
    '',
    ...values,
  ]);
}

test('the form offers the rooms, a date field and the quarter hours of the day', async ({ page }) => {
  startWith({ now: monday });
  await page.goto('/book');
  await expectOptions(page, 'room-select', 'Choose a room', allRooms);
  await expectOptions(page, 'start-select', 'Choose a time', quarters.slice(0, -1));
  await expectOptions(page, 'end-select', 'Choose a time', quarters.slice(1));
  await expect(page.getByTestId('day-input')).toHaveAttribute('type', 'date');
});
