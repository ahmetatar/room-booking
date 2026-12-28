import type { DatabaseSync } from "node:sqlite";
import { type Booking, formatTimes, istanbulTime, refusalReason } from "./booking-rules";

export type BookingResult = { made: Booking } | { refused: string };

function createTable(db: DatabaseSync) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS bookings (
      id INTEGER PRIMARY KEY,
      form_id TEXT NOT NULL,
      room TEXT NOT NULL,
      name TEXT NOT NULL,
      title TEXT NOT NULL,
      day TEXT NOT NULL,
      start_time TEXT NOT NULL,
      end_time TEXT NOT NULL
    )
  `);
}

/**
 * Stores the booking, or says why not. `formId` names the opened form it was sent from: the same booking sent twice
 * from one form (a double press before the page's JavaScript has loaded) is one booking, and both get it as made.
 */
export function makeBooking(db: DatabaseSync, entered: Booking, formId: string, now: Date): BookingResult {
  const booking = { ...entered, name: entered.name.trim(), title: entered.title.trim() };
  createTable(db);

  // Takes the write lock before reading, so that no other booking can come between the check and the insert.
  db.exec("BEGIN IMMEDIATE");
  try {
    const result = decide(db, booking, formId, now);
    db.exec("COMMIT");
    return result;
  } catch (error) {
    if (db.isTransaction) db.exec("ROLLBACK");
    throw error;
  }
}

function decide(db: DatabaseSync, booking: Booking, formId: string, now: Date): BookingResult {
  const { room, name, title, day, start, end } = booking;

  // Before the rules: the start may have passed between the two presses.
  const alreadyMade = db
    .prepare(
      `SELECT 1 FROM bookings
       WHERE form_id = ? AND room = ? AND name = ? AND title = ? AND day = ? AND start_time = ? AND end_time = ?`,
    )
    .get(formId, room, name, title, day, start, end);
  if (formId !== "" && alreadyMade) return { made: booking };

  const reason = refusalReason(booking, istanbulTime(now));
  if (reason !== null) return { refused: reason };

  const taken = db
    .prepare(
      `SELECT start_time, end_time FROM bookings
       WHERE room = ? AND day = ? AND start_time < ? AND end_time > ?
       ORDER BY start_time LIMIT 1`,
    )
    .get(room, day, end, start);
  if (taken) {
    const times = formatTimes({ start: String(taken.start_time), end: String(taken.end_time) });
    return { refused: `${room} is already booked ${times}.` };
  }

  db.prepare(
    "INSERT INTO bookings (form_id, room, name, title, day, start_time, end_time) VALUES (?, ?, ?, ?, ?, ?, ?)",
  ).run(formId, room, name, title, day, start, end);
  return { made: booking };
}
