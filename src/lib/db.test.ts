import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { expect, test } from "vitest";
import { openDatabase } from "./db";

test("data written to a database file is there when it is opened again", () => {
  const folder = mkdtempSync(join(tmpdir(), "room-booking-"));
  try {
    const path = join(folder, "nested", "test.db");
    const first = openDatabase(path);
    first.exec("CREATE TABLE t (name TEXT); INSERT INTO t VALUES ('a')");
    first.close();

    const second = openDatabase(path);
    expect(second.prepare("SELECT name FROM t").get()).toEqual({ name: "a" });
    second.close();
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
});
