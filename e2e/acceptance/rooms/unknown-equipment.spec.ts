import { expect, test } from '@playwright/test';
import { expectRooms } from '../../helpers/rooms';

test('unknown equipment in the address is ignored', async ({ page }) => {
  await page.goto('/?equipment=projector&equipment=video');
  await expectRooms(page, ['Room D', 'Room E']);
});
