import { expect, test } from '@playwright/test';
import {
  book, booking, expectConfirmed, expectFields, expectRefused, monday, startWith, storedBookings,
} from '../../helpers/bookings';

test('a name of 80 characters and a title of 100 are stored whole', async ({ page }) => {
  startWith({ now: monday });
  const wanted = { ...booking, name: 'ş'.repeat(80), title: 'ü'.repeat(100) };
  await book(page, { ...wanted, name: `  ${wanted.name}  `, title: `  ${wanted.title}  ` });
  await expectConfirmed(page, wanted, 'Tuesday 16 March 2027');
  expect(storedBookings()).toEqual([wanted]);
});

const refused = [
  { field: 'name', text: 'ş'.repeat(81), reason: 'Your name can be at most 80 characters long.' },
  { field: 'title', text: 'ü'.repeat(101), reason: 'The title can be at most 100 characters long.' },
];

for (const { field, text, reason } of refused) {
  test(`a ${field} of ${text.length} characters is refused`, async ({ page }) => {
    startWith({ now: monday });
    const entered = { ...booking, [field]: text };
    await book(page, entered);
    await expectRefused(page, reason);
    await expectFields(page, entered);
    expect(storedBookings()).toEqual([]);
  });
}
