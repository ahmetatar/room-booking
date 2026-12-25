import { expect, test } from '@playwright/test';
import { expectRooms } from '../../helpers/rooms';

const rooms = [
  { name: 'Room A', capacity: '4 people', equipment: ['Screen'] },
  { name: 'Room B', capacity: '6 people', equipment: ['Whiteboard'] },
  { name: 'Room C', capacity: '8 people', equipment: ['Screen', 'Whiteboard'] },
  { name: 'Room D', capacity: '12 people', equipment: ['Screen', 'Video conferencing'] },
  { name: 'Room E', capacity: '20 people', equipment: ['Screen', 'Whiteboard', 'Video conferencing'] },
];

test('all rooms are listed with their capacity and equipment', async ({ page }) => {
  await page.goto('/');
  await expectRooms(page, rooms.map((room) => room.name));
  for (const [index, room] of rooms.entries()) {
    const card = page.getByTestId('room-card').nth(index);
    await expect(card.getByTestId('room-name')).toBeVisible();
    await expect(card.getByTestId('room-capacity')).toBeVisible();
    await expect(card.getByTestId('room-capacity')).toHaveText(room.capacity);
    await expect(card.getByTestId('room-equipment')).toHaveText(room.equipment);
    for (const item of await card.getByTestId('room-equipment').all()) await expect(item).toBeVisible();
  }
  await expect(page.getByTestId('no-rooms')).toHaveCount(0);
  await expect(page.getByTestId('people-error')).toHaveCount(0);
});
