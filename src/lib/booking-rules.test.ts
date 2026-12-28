import { describe, expect, test } from "vitest";
import { type Booking, endTimes, formatDay, istanbulTime, refusalReason, startTimes } from "./booking-rules";

const booking: Booking = {
  room: "Room C",
  name: "Deniz Kaya",
  title: "Weekly sync",
  day: "2027-03-16",
  start: "10:00",
  end: "11:00",
};

/** The reason for the booking with these changes, sent on Monday 15 March 2027 at 11:30:40 in Istanbul. */
const reason = (changes: Partial<Booking>, now = "2027-03-15T11:30:40+03:00") =>
  refusalReason({ ...booking, ...changes }, istanbulTime(new Date(now)));

const limit = "Rooms can be booked at most 30 days ahead, until Wednesday 14 April 2027.";
const passed = "This time has already passed.";
const noTime = "Choose a start and an end time.";
const quarter = "Bookings start and end on a quarter hour, such as 10:00 or 10:15.";
const hours = "Bookings are between 08:00 and 20:00.";
const order = "The end must be after the start.";
const length = "A booking can be at most 4 hours long.";

test("the times offered are the quarter hours of the day", () => {
  expect([startTimes.length, startTimes[0], startTimes[1], startTimes.at(-1)]).toEqual([48, "08:00", "08:15", "19:45"]);
  expect([endTimes.length, endTimes[0], endTimes.at(-1)]).toEqual([48, "08:15", "20:00"]);
});

describe("istanbulTime", () => {
  test("is already the next day after 21:00 UTC", () => {
    const before = istanbulTime(new Date("2027-03-14T20:59:59Z"));
    const after = istanbulTime(new Date("2027-03-14T21:00:00Z"));
    expect(before.minutes).toBe(23 * 60 + 59);
    expect(after).toEqual({ dayNumber: before.dayNumber + 1, minutes: 0 });
  });
});

test("a day is written with its weekday", () => {
  expect(formatDay("2027-03-16")).toBe("Tuesday 16 March 2027");
  expect(formatDay("2028-02-29")).toBe("Tuesday 29 February 2028");
});

describe("refusalReason", () => {
  test.each<[string, Partial<Booking>]>([
    ["an ordinary booking", {}],
    ["the shortest", { end: "10:15" }],
    ["the longest, from opening", { start: "08:00", end: "12:00" }],
    ["the longest, until closing", { start: "16:00", end: "20:00" }],
    ["one from the current minute", { day: "2027-03-15", start: "11:30", end: "12:00" }],
    ["one on the last day", { day: "2027-04-14" }],
    ["one on a Sunday", { day: "2027-03-21" }],
    ["the longest name and title", { name: "ş".repeat(80), title: "😀".repeat(100) }],
  ])("%s is allowed", (_, changes) => {
    expect(reason(changes)).toBeNull();
  });

  test.each<[Partial<Booking>, string]>([
    [{ room: "" }, "Choose a room."],
    [{ room: "room c" }, "Choose a room."],
    [{ name: "" }, "Enter your name."],
    [{ name: "a".repeat(81) }, "Your name can be at most 80 characters long."],
    [{ title: "" }, "Enter a title."],
    [{ title: "a".repeat(101) }, "The title can be at most 100 characters long."],
    [{ day: "" }, "Choose a day."],
    [{ day: "16.03.2027" }, "Choose a day."],
    [{ day: "2027-02-29" }, "Choose a day."],
    [{ day: "02027-03-16" }, "Choose a day."],
    [{ day: "002027-03-16" }, "Choose a day."],
    [{ day: "2027-13-01" }, "Choose a day."],
    [{ day: "2027-03-00" }, "Choose a day."],
    [{ start: "" }, noTime],
    [{ end: "" }, noTime],
    [{ start: "10:xx" }, noTime],
    [{ start: "10:60" }, noTime],
    [{ end: "24:00" }, noTime],
    [{ end: "11:00\n" }, noTime],
    [{ start: "10:07" }, quarter],
    [{ end: "10:50" }, quarter],
    [{ start: "07:45" }, hours],
    [{ end: "20:15" }, hours],
    [{ end: "10:00" }, order],
    [{ end: "09:45" }, order],
    [{ end: "14:15" }, length],
    [{ day: "2027-03-15", start: "11:15", end: "12:00" }, passed],
    [{ day: "2027-03-14", start: "15:00", end: "16:00" }, passed],
    [{ day: "0099-03-14" }, passed],
    [{ day: "2027-04-15" }, limit],
    [{ day: "12027-03-16" }, limit],
  ])("%j is refused with %j", (changes, expected) => {
    expect(reason(changes)).toBe(expected);
  });

  test("the first broken rule is the one named", () => {
    const broken: [Partial<Booking>, string][] = [
      [{ room: "" }, "Choose a room."],
      [{ name: "" }, "Enter your name."],
      [{ title: "" }, "Enter a title."],
      [{ day: "" }, "Choose a day."],
      [{ start: "" }, noTime],
      [{ start: "07:50", end: "20:00" }, quarter],
      [{ start: "07:45", end: "12:15" }, hours],
      [{ start: "08:00", end: "12:15" }, length],
    ];
    for (const [index, [, expected]] of broken.entries()) {
      const later = broken.slice(index).reverse().map(([changes]) => changes);
      expect(reason(Object.assign({ day: "2027-03-14" }, ...later))).toBe(expected);
    }
  });

  test("today and the last day are Istanbul's", () => {
    const afterMidnight = "2027-03-15T00:30:00+03:00"; // still 14 March in UTC
    expect(reason({ day: "2027-03-14", start: "19:00", end: "20:00" }, afterMidnight)).toBe(passed);
    expect(reason({ day: "2027-04-14" }, afterMidnight)).toBeNull();
    expect(reason({ day: "2027-04-15" }, afterMidnight)).toBe(limit);
  });
});
