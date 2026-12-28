import type { DatabaseSync } from "node:sqlite";
import { beforeEach, expect, test } from "vitest";
import type { Booking } from "./booking-rules";
import { makeBooking } from "./bookings";
import { openDatabase } from "./db";

const now = new Date("2027-03-15T11:30:10+03:00");
const booking: Booking = {
  room: "Room C",
  name: "Deniz Kaya",
  title: "Weekly sync",
  day: "2027-03-16",
  start: "10:00",
  end: "11:00",
};

let db: DatabaseSync;
let forms = 0;

beforeEach(() => {
  db = openDatabase(":memory:");
});

/** Books from a form of its own. */
const make = (changes: Partial<Booking> = {}) => makeBooking(db, { ...booking, ...changes }, `form ${forms++}`, now);

const stored = () =>
  db
    .prepare(`SELECT room, name, title, day, start_time AS "start", end_time AS "end" FROM bookings ORDER BY id`)
    .all()
    .map((row) => ({ ...row }));

test("a booking is stored without the spaces around the name and the title", () => {
  expect(make({ name: "  Deniz Kaya ", title: " Weekly sync  " })).toEqual({ made: booking });
  expect(stored()).toEqual([booking]);
});

test("a booking that breaks a rule is refused and not stored", () => {
  expect(make({ name: "   " })).toEqual({ refused: "Enter your name." });
  expect(stored()).toEqual([]);
});

test("an overlapping booking is refused with the earliest it overlaps", () => {
  make({ start: "11:30", end: "12:30" });
  make();
  for (const [start, end] of [["10:00", "11:00"], ["09:30", "10:15"], ["10:45", "11:15"], ["10:15", "10:45"], ["09:00", "13:00"]]) {
    expect(make({ start, end })).toEqual({ refused: "Room C is already booked 10:00–11:00." });
  }
  expect(make({ start: "12:00", end: "13:00" })).toEqual({ refused: "Room C is already booked 11:30–12:30." });
  expect(stored()).toHaveLength(2);
});

test("bookings that touch, or are in another room or on another day, are made", () => {
  make();
  for (const changes of [
    { start: "11:00", end: "12:00" },
    { start: "09:00", end: "10:00" },
    { room: "Room D" },
    { day: "2027-03-17" },
  ]) {
    expect(make(changes)).toEqual({ made: { ...booking, ...changes } });
  }
  expect(stored()).toHaveLength(5);
});

test("the same booking sent twice from one form is made once, also when its start passes in between", () => {
  const today = { ...booking, day: "2027-03-15", start: "11:30", end: "12:00" };
  expect(makeBooking(db, today, "one form", now)).toEqual({ made: today });
  expect(makeBooking(db, today, "one form", new Date("2027-03-15T11:31:00+03:00"))).toEqual({ made: today });
  expect(stored()).toEqual([today]);
});

test("another booking from the same form is a booking of its own", () => {
  makeBooking(db, booking, "one form", now);
  expect(makeBooking(db, { ...booking, title: "Another" }, "one form", now)).toEqual({
    refused: "Room C is already booked 10:00–11:00.",
  });
  const later = { ...booking, start: "14:00", end: "15:00" };
  expect(makeBooking(db, later, "one form", now)).toEqual({ made: later });
  expect(stored()).toEqual([booking, later]);
});

test("without a form's id nothing counts as sent twice", () => {
  makeBooking(db, booking, "", now);
  expect(makeBooking(db, booking, "", now)).toEqual({ refused: "Room C is already booked 10:00–11:00." });
});
