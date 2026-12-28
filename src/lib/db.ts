import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { DatabaseSync } from "node:sqlite";

/** The database file: DATABASE_PATH, or data/room-booking.db in the project folder. */
export function databasePath(): string {
  return process.env.DATABASE_PATH ?? "data/room-booking.db";
}

/** Opens a SQLite database (":memory:" for a throwaway one), creating its folder if needed. */
export function openDatabase(path: string = databasePath()): DatabaseSync {
  if (path !== ":memory:") mkdirSync(dirname(path), { recursive: true });
  const db = new DatabaseSync(path, { timeout: 5000 }); // waits for another connection's write instead of failing
  db.exec("PRAGMA foreign_keys = ON");
  return db;
}
