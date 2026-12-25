import { expect, test } from '@playwright/test';
import { type Booking, booking, expectRefused, fillForm, monday, shown, startWith, storedBookings } from '../../helpers/bookings';

const quarter = 'Bookings start and end on a quarter hour, such as 10:00 or 10:15.';
const hours = 'Bookings are between 08:00 and 20:00.';
const order = 'The end must be after the start.';
const length = 'A booking can be at most 4 hours long.';
const noTime = 'Choose a start and an end time.';
const limit = 'Rooms can be booked at most 30 days ahead, until Wednesday 14 April 2027.';

const cases: { field: keyof Booking; value: string; end?: string; reason: string }[] = [
  { field: 'start', value: '10:07', reason: quarter },
  { field: 'start', value: '07:45', reason: hours },
  { field: 'start', value: '11:15', reason: order },
  { field: 'start', value: '10:xx', reason: noTime },
  { field: 'end', value: '10:50', reason: quarter },
  { field: 'end', value: '20:15', reason: hours },
  { field: 'end', value: '14:15', reason: length },
  { field: 'room', value: 'Room Z', reason: 'Choose a room.' },
  { field: 'day', value: '2027-02-30', reason: 'Choose a day.' },
  { field: 'day', value: '2027-03-14', reason: 'This time has already passed.' },
  { field: 'day', value: '2027-04-15', reason: limit },
  { field: 'name', value: '   ', reason: 'Enter your name.' },
  { field: 'title', value: '   ', reason: 'Enter a title.' },
  { field: 'name', value: 'a'.repeat(81), reason: 'Your name can be at most 80 characters long.' },
  { field: 'title', value: 'a'.repeat(101), reason: 'The title can be at most 100 characters long.' },
  { field: 'start', value: '07:45', end: '12:15', reason: hours }, // also too long, which comes later in the table
];

/** Matches the text in a request body: as it is, or URL-encoded. */
function inBody(text: string): RegExp {
  return new RegExp(text.replace(/[ :]/g, (character) => (character === ' ' ? '( |\\+|%20)' : '(:|%3A)')), 'gi');
}

for (const { field, value, end = booking.end, reason } of cases) {
  test(`the server refuses the ${field} "${value}" (end ${end})`, async ({ page }) => {
    startWith({ now: monday });
    await page.goto('/book');
    await fillForm(page, { ...booking, end });

    let changed = 0;
    await page.route('**/*', async (route) => {
      const body = route.request().postDataBuffer()?.toString('latin1');
      if (route.request().method() !== 'POST' || !body) return route.fallback();
      const altered = body.replace(inBody(booking[field]), () => {
        changed++;
        return value;
      });
      return route.fallback({ postData: Buffer.from(altered, 'latin1') });
    });
    await shown(page, 'book-submit').click();
    await expectRefused(page, reason);
    expect(changed, 'the value was found in the request and changed').toBeGreaterThan(0);
    expect(storedBookings()).toEqual([]);
  });
}
