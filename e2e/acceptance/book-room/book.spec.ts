import { expect, test } from '@playwright/test';
import { book, booking, expectConfirmed, monday, startWith, storedBookings } from '../../helpers/bookings';

test('a booking is made, confirmed and stored', async ({ page }) => {
  startWith({ now: monday });
  const wanted = { ...booking, name: 'Ayşe Yılmaz', title: 'Bütçe görüşmesi' };
  await book(page, { ...wanted, name: `  ${wanted.name} `, title: ` ${wanted.title}  ` });
  await expectConfirmed(page, wanted, 'Tuesday 16 March 2027');
  expect(storedBookings()).toEqual([wanted]);
});
