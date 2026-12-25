import { expect, test } from '@playwright/test';
import {
  book, booking, expectConfirmed, expectRefused, monday, setNow, startWith, storedBookings,
} from '../../helpers/bookings';

const cases = [
  { broken: 'name and title', fields: { name: '', title: '' }, reason: 'Enter your name.' },
  { broken: 'title and order', fields: { title: '', end: '09:45' }, reason: 'Enter a title.' },
  {
    broken: 'length and past',
    fields: { day: '2027-03-14', start: '08:00', end: '12:15' },
    reason: 'A booking can be at most 4 hours long.',
  },
];

for (const { broken, fields, reason } of cases) {
  test(`${broken}: only the first reason is shown`, async ({ page }) => {
    startWith({ now: monday });
    await book(page, { ...booking, ...fields });
    await expectRefused(page, reason);
    expect(storedBookings()).toEqual([]);
  });
}

test('past and overlap: only the first reason is shown', async ({ page }) => {
  startWith({ now: monday });
  const made = { ...booking, day: '2027-03-15', start: '11:45', end: '12:45' };
  await book(page, made);
  await expectConfirmed(page, made, 'Monday 15 March 2027');
  setNow('2027-03-15T11:50:00+03:00');
  await book(page, made);
  await expectRefused(page, 'This time has already passed.');
  expect(storedBookings()).toEqual([made]);
});
