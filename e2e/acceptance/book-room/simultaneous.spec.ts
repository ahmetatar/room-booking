import { expect, test } from '@playwright/test';
import { booking, expectConfirmed, expectRefused, fillForm, monday, startWith, storedBookings } from '../../helpers/bookings';

const times = [['10:00', '11:00'], ['10:00', '11:00'], ['09:00', '11:00'], ['10:30', '11:30'], ['10:45', '12:00']];

// More than one round, because a race does not show every time.
for (const room of ['Room A', 'Room C', 'Room E']) {
  test(`of five simultaneous bookings of ${room}, exactly one is made`, async ({ browser }) => {
    test.setTimeout(60_000);
    startWith({ now: monday });
    const people = await Promise.all(
      times.map(async ([start, end], index) => {
        const page = await (await browser.newContext()).newPage();
        const wanted = { ...booking, room, name: `Person ${index + 1}`, start, end };
        await page.goto('/book');
        await fillForm(page, wanted);
        return { page, wanted };
      }),
    );

    await Promise.all(people.map(({ page }) => page.getByTestId('book-submit').click()));

    for (const { page } of people) {
      await expect(page.getByTestId('booking-confirmed').or(page.getByTestId('booking-error'))).toBeVisible();
    }
    const stored = storedBookings();
    expect(stored).toHaveLength(1);
    for (const { page, wanted } of people) {
      if (wanted.name === stored[0].name) {
        expect(stored[0]).toEqual(wanted);
        await expectConfirmed(page, wanted, 'Tuesday 16 March 2027');
      } else {
        await expectRefused(page, `${room} is already booked ${stored[0].start}–${stored[0].end}.`);
      }
    }
  });
}
