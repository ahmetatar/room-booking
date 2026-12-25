import { existsSync, renameSync, writeFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { expect, type Locator, type Page } from '@playwright/test';
import { tokenColor } from './rooms';

export type Booking = { room: string; name: string; title: string; day: string; start: string; end: string };

/** Monday 15 March 2027, 11:30:10 in Istanbul. */
export const monday = '2027-03-15T11:30:10+03:00';

export const booking: Booking = {
  room: 'Room C',
  name: 'Deniz Kaya',
  title: 'Weekly sync',
  day: '2027-03-16',
  start: '10:00',
  end: '11:00',
};

function environment(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is not set: run the tests with -c e2e/playwright.config.ts`);
  return value;
}

/** Sets the server's clock; it runs on from there. */
export function setNow(time: string) {
  const file = environment('E2E_CLOCK_FILE');
  writeFileSync(`${file}.new`, String(Date.parse(time) - Date.now()));
  renameSync(`${file}.new`, file); // at once, so the server never reads half a number
}

function withBookings<T>(use: (db: DatabaseSync) => T, none: T): T {
  const path = environment('E2E_DATABASE_PATH');
  if (!existsSync(path)) return none;
  const db = new DatabaseSync(path, { timeout: 5000 });
  try {
    const table = db.prepare("SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = 'bookings'").get();
    return table ? use(db) : none;
  } finally {
    db.close();
  }
}

/** Starts a test with no bookings, at the given time. */
export function startWith({ now }: { now: string }) {
  setNow(now);
  withBookings((db) => void db.exec('DELETE FROM bookings'), undefined);
}

/** Every stored booking, by day, start and room. */
export function storedBookings(): Booking[] {
  return withBookings(
    (db) =>
      db
        .prepare('SELECT room, name, title, day, start_time, end_time FROM bookings ORDER BY day, start_time, room')
        .all()
        .map((row) => ({
          room: String(row.room),
          name: String(row.name),
          title: String(row.title),
          day: String(row.day),
          start: String(row.start_time),
          end: String(row.end_time),
        })),
    [],
  );
}

/** The element a person sees. Next.js can keep a page the person left in the document, hidden. */
export function shown(page: Page, id: string): Locator {
  return page.getByTestId(id).filter({ visible: true });
}

/** Fills only the given fields. An empty value empties the field. */
export async function fillForm(page: Page, fields: Partial<Booking>) {
  if (fields.room !== undefined) await shown(page, 'room-select').selectOption(fields.room);
  if (fields.name !== undefined) await shown(page, 'name-input').fill(fields.name);
  if (fields.title !== undefined) await shown(page, 'title-input').fill(fields.title);
  if (fields.day !== undefined) await shown(page, 'day-input').fill(fields.day);
  if (fields.start !== undefined) await shown(page, 'start-select').selectOption(fields.start);
  if (fields.end !== undefined) await shown(page, 'end-select').selectOption(fields.end);
}

/** Opens the form, fills it and presses the button. */
export async function book(page: Page, fields: Partial<Booking>) {
  await page.goto('/book');
  await fillForm(page, fields);
  await shown(page, 'book-submit').click();
}

export async function expectFields(page: Page, fields: Booking) {
  await expect(shown(page, 'room-select')).toHaveValue(fields.room);
  await expect(shown(page, 'name-input')).toHaveValue(fields.name);
  await expect(shown(page, 'title-input')).toHaveValue(fields.title);
  await expect(shown(page, 'day-input')).toHaveValue(fields.day);
  await expect(shown(page, 'start-select')).toHaveValue(fields.start);
  await expect(shown(page, 'end-select')).toHaveValue(fields.end);
}

/** The confirmation is shown in place of the form, with this booking. `dayText` is the day as a person reads it. */
export async function expectConfirmed(page: Page, made: Booking, dayText: string) {
  const confirmed = shown(page, 'booking-confirmed');
  await expect(confirmed).toBeVisible();
  const texts = {
    'confirmed-room': made.room,
    'confirmed-title': made.title,
    'confirmed-name': made.name,
    'confirmed-day': dayText,
    'confirmed-time': `${made.start}–${made.end}`,
  };
  for (const [id, text] of Object.entries(texts)) {
    await expect(confirmed.getByTestId(id)).toBeVisible();
    await expect(confirmed.getByTestId(id)).toHaveText(text);
  }
  await expect(shown(page, 'book-submit')).toHaveCount(0);
  await expect(shown(page, 'booking-error')).toHaveCount(0);
}

/** The booking is refused with this reason, and the form is still there. */
export async function expectRefused(page: Page, reason: string) {
  const error = shown(page, 'booking-error');
  await expect(error).toBeVisible();
  await expect(error).toHaveText(reason);
  await expect(error).toHaveCSS('color', await tokenColor(page, '--color-feedback-danger'));
  await expect(shown(page, 'booking-confirmed')).toHaveCount(0);
  await expect(shown(page, 'book-submit')).toBeVisible();
}
