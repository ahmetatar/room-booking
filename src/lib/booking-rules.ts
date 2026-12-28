import { rooms } from "./rooms";

/** A booking as the form sends it and the database stores it: the day as `2027-03-16`, the times as `10:00`. */
export type Booking = { room: string; name: string; title: string; day: string; start: string; end: string };

/** A moment as Istanbul's calendar and clock show it. */
export type IstanbulTime = { dayNumber: number; minutes: number };

const opens = 8 * 60;
const closes = 20 * 60;
const quarter = 15;
const longest = 4 * 60;
const daysAhead = 30;
const longestName = 80;
const longestTitle = 100;

const dayLength = 24 * 60 * 60 * 1000;

/** The quarter hours a booking can start at, 08:00 to 19:45, and end at, 08:15 to 20:00. */
export const startTimes = quarterHours(opens, closes - quarter);
export const endTimes = quarterHours(opens + quarter, closes);

function quarterHours(first: number, last: number): string[] {
  return Array.from({ length: (last - first) / quarter + 1 }, (_, index) => {
    const minutes = first + index * quarter;
    return `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
  });
}

/**
 * Days since 1 January 1970, or null when the text is not a real date. Date fields allow years of up to six digits.
 * A longer year has no leading zero: bookings are compared by the day's text, so a day must have only one spelling.
 */
function parseDay(text: string): number | null {
  const match = /^([0-9]{4}|[1-9][0-9]{4,5})-([0-9]{2})-([0-9]{2})$/.exec(text);
  if (!match) return null;
  const [year, month, day] = match.slice(1).map(Number);
  const date = new Date(0);
  date.setUTCFullYear(year, month - 1, day);
  const real = date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
  return real ? date.getTime() / dayLength : null;
}

/** Minutes since midnight, or null when the text is not a time. */
function parseTime(text: string): number | null {
  const match = /^([01][0-9]|2[0-3]):([0-5][0-9])$/.exec(text);
  return match && Number(match[1]) * 60 + Number(match[2]);
}

function formatDayNumber(dayNumber: number): string {
  const date = new Date(dayNumber * dayLength);
  const part = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat("en-GB", { ...options, timeZone: "UTC" }).format(date);
  return [{ weekday: "long" }, { day: "numeric" }, { month: "long" }, { year: "numeric" }]
    .map((options) => part(options as Intl.DateTimeFormatOptions))
    .join(" ");
}

/** The day as a person reads it: "Tuesday 16 March 2027". */
export function formatDay(day: string): string {
  const dayNumber = parseDay(day);
  if (dayNumber === null) throw new Error(`Not a date: ${day}`);
  return formatDayNumber(dayNumber);
}

/** "10:00–11:00" */
export function formatTimes({ start, end }: Pick<Booking, "start" | "end">): string {
  return `${start}–${end}`;
}

export function istanbulTime(now: Date): IstanbulTime {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Istanbul",
    hourCycle: "h23",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
  }).formatToParts(now);
  const value = (type: Intl.DateTimeFormatPartTypes) => Number(parts.find((part) => part.type === type)?.value);
  return {
    dayNumber: Date.UTC(value("year"), value("month") - 1, value("day")) / dayLength,
    minutes: value("hour") * 60 + value("minute"),
  };
}

/**
 * Why a booking is refused, whatever else is booked: the first reason that applies, or null.
 * The name and the title come without the spaces around them.
 */
export function refusalReason(booking: Booking, now: IstanbulTime): string | null {
  if (!rooms.some((room) => room.name === booking.room)) return "Choose a room.";

  if (booking.name === "") return "Enter your name.";
  if (characters(booking.name) > longestName) return `Your name can be at most ${longestName} characters long.`;
  if (booking.title === "") return "Enter a title.";
  if (characters(booking.title) > longestTitle) return `The title can be at most ${longestTitle} characters long.`;

  const day = parseDay(booking.day);
  if (day === null) return "Choose a day.";

  const start = parseTime(booking.start);
  const end = parseTime(booking.end);
  if (start === null || end === null) return "Choose a start and an end time.";
  if (start % quarter !== 0 || end % quarter !== 0) {
    return "Bookings start and end on a quarter hour, such as 10:00 or 10:15.";
  }
  if (start < opens || end > closes) return "Bookings are between 08:00 and 20:00.";
  if (end <= start) return "The end must be after the start.";
  if (end - start > longest) return "A booking can be at most 4 hours long.";

  if (day < now.dayNumber || (day === now.dayNumber && start < now.minutes)) return "This time has already passed.";
  const lastDay = now.dayNumber + daysAhead;
  if (day > lastDay) {
    return `Rooms can be booked at most ${daysAhead} days ahead, until ${formatDayNumber(lastDay)}.`;
  }
  return null;
}

/** Counts an emoji or another character outside the basic plane once, unlike `length`. */
function characters(text: string): number {
  return [...text].length;
}
