import { expect, test } from '@playwright/test';
import {
  book, booking, expectConfirmed, expectFields, expectRefused, fillForm, monday, startWith, storedBookings,
} from '../../helpers/bookings';

test('a refused booking can be corrected and sent again', async ({ page }) => {
  startWith({ now: monday });
  await book(page, booking);
  await expectConfirmed(page, booking, 'Tuesday 16 March 2027');

  const wanted = { ...booking, name: 'Ayşe Yılmaz', title: 'Budget review' };
  await book(page, wanted);
  await expectRefused(page, 'Room C is already booked 10:00–11:00.');
  await expectFields(page, wanted);

  await fillForm(page, { start: '11:00', end: '12:00' });
  await page.getByTestId('book-submit').click();
  const corrected = { ...wanted, start: '11:00', end: '12:00' };
  await expectConfirmed(page, corrected, 'Tuesday 16 March 2027');
  expect(storedBookings()).toEqual([booking, corrected]);
});
