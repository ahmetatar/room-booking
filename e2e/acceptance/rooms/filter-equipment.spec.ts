import { expect, test } from '@playwright/test';
import { addressValues, allRooms, expectNotYetFiltered, expectRooms } from '../../helpers/rooms';

const kinds = ['screen', 'whiteboard', 'video'];
const cases = [
  { needed: ['screen'], listed: ['Room A', 'Room C', 'Room D', 'Room E'] },
  { needed: ['whiteboard'], listed: ['Room B', 'Room C', 'Room E'] },
  { needed: ['video'], listed: ['Room D', 'Room E'] },
  { needed: ['screen', 'whiteboard'], listed: ['Room C', 'Room E'] },
  { needed: ['screen', 'whiteboard', 'video'], listed: ['Room E'] },
];

for (const { needed, listed } of cases) {
  test(`rooms with ${needed.join(' and ')}`, async ({ page }) => {
    await page.goto('/');
    await expectRooms(page, allRooms);
    for (const kind of needed) await page.getByTestId(`equipment-${kind}`).check();
    await expectNotYetFiltered(page);
    await page.getByTestId('filter-apply').click();
    await expectRooms(page, listed);
    await expect.poll(() => addressValues(page, 'equipment')).toEqual([...needed].sort());
    for (const kind of kinds) {
      await expect(page.getByTestId(`equipment-${kind}`)).toBeChecked({ checked: needed.includes(kind) });
    }
  });
}
