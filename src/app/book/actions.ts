"use server";

import { type Booking, formatDay, formatTimes } from "../../lib/booking-rules";
import { makeBooking } from "../../lib/bookings";
import { openDatabase } from "../../lib/db";

export type BookState =
  | { status: "refused"; reason: string; entered: Booking }
  | { status: "confirmed"; room: string; title: string; name: string; day: string; time: string }
  | null;

export async function book(_previous: BookState, form: FormData): Promise<BookState> {
  const text = (field: string) => {
    const value = form.get(field);
    return typeof value === "string" ? value : "";
  };
  const entered: Booking = {
    room: text("room"),
    name: text("name"),
    title: text("title"),
    day: text("day"),
    start: text("start"),
    end: text("end"),
  };

  const db = openDatabase();
  try {
    const result = makeBooking(db, entered, text("formId"), new Date());
    if ("refused" in result) return { status: "refused", reason: result.refused, entered };
    const { room, title, name, day } = result.made;
    return { status: "confirmed", room, title, name, day: formatDay(day), time: formatTimes(result.made) };
  } finally {
    db.close();
  }
}
