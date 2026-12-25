import { expect, test } from '@playwright/test';
import { book, booking, expectConfirmed, expectRefused, monday, startWith, storedBookings } from '../../helpers/bookings';

const first = { ...booking, name: 'Ayşe Yılmaz', start: '10:00', end: '11:00' };
const second = { ...booking, name: 'Ayşe Yılmaz', start: '11:30', end: '12:30' };

const cases = [
  { how: 'at the same time', start: '10:00', end: '11:00', taken: '10:00–11:00' },
  { how: 'over the start', start: '09:30', end: '10:15', taken: '10:00–11:00' },
  { how: 'over the end', start: '10:45', end: '11:15', taken: '10:00–11:00' },
  { how: 'inside', start: '10:15', end: '10:45', taken: '10:00–11:00' },
  { how: 'around both', start: '09:00', end: '13:00', taken: '10:00–11:00' },
  { how: 'over the end of the second', start: '12:00', end: '13:00', taken: '11:30–12:30' },
];

test('a booking that overlaps another in the room is refused', async ({ browser }) => {
  startWith({ now: monday });
  const other = await (await browser.newContext()).newPage();
  // The later one first: the reason names the earliest in the day, not the first one stored.
  for (const made of [second, first]) {
    await book(other, made);
    await expectConfirmed(other, made, 'Tuesday 16 March 2027');
  }

  const page = await (await browser.newContext()).newPage();
  for (const { how, start, end, taken } of cases) {
    await test.step(how, async () => {
      await book(page, { ...booking, start, end });
      await expectRefused(page, `Room C is already booked ${taken}.`);
      expect(storedBookings()).toEqual([first, second]);
    });
  }
});
