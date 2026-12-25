import { describe, expect, test } from "vitest";
import { findRooms, parseRoomFilters } from "./rooms";

const names = (query: Parameters<typeof parseRoomFilters>[0]) =>
  findRooms(parseRoomFilters(query)).map((room) => room.name);

describe("parseRoomFilters", () => {
  test.each([undefined, ""])("%j people means no limit and is not an error", (people) => {
    expect(parseRoomFilters({ people })).toEqual({
      peopleText: "",
      people: null,
      peopleInvalid: false,
      equipment: [],
    });
  });

  test.each([
    ["1", 1],
    ["8", 8],
    ["10", 10],
    ["08", 8],
  ])("%j people is valid", (text, people) => {
    expect(parseRoomFilters({ people: text })).toMatchObject({ peopleText: text, people, peopleInvalid: false });
  });

  test.each(["0", "00", "-1", "+1", "2.5", "6.0", "1e1", "0x8", "abc", "8a", " ", " 8", "8\n", "٨"])(
    "%j people is refused and kept as entered",
    (text) => {
      expect(parseRoomFilters({ people: text })).toMatchObject({
        peopleText: text,
        people: null,
        peopleInvalid: true,
      });
    },
  );

  test("the first of repeated people counts", () => {
    expect(parseRoomFilters({ people: ["6", "12"] })).toMatchObject({ peopleText: "6", people: 6 });
  });

  test("equipment is read once or repeated, and unknown values are ignored", () => {
    expect(parseRoomFilters({ equipment: "video" }).equipment).toEqual(["video"]);
    expect(parseRoomFilters({ equipment: ["video", "projector", "screen", "video"] }).equipment).toEqual([
      "screen",
      "video",
    ]);
    expect(parseRoomFilters({ equipment: "projector" }).equipment).toEqual([]);
  });
});

describe("findRooms", () => {
  test("a room whose capacity equals the number of people matches, a smaller one does not", () => {
    expect(names({ people: "8" })).toEqual(["Room C", "Room D", "Room E"]);
    expect(names({ people: "9" })).toEqual(["Room D", "Room E"]);
  });

  test("a room must have all of the equipment", () => {
    expect(names({ equipment: ["screen", "whiteboard"] })).toEqual(["Room C", "Room E"]);
  });

  test("people and equipment narrow together", () => {
    expect(names({ people: "10", equipment: ["screen", "whiteboard"] })).toEqual(["Room E"]);
  });

  test("people that are not valid leave only the equipment filter", () => {
    expect(names({ people: "abc", equipment: "whiteboard" })).toEqual(["Room B", "Room C", "Room E"]);
  });

  test("no room holds more people than the largest", () => {
    expect(names({ people: "20" })).toEqual(["Room E"]);
    expect(names({ people: "21" })).toEqual([]);
    expect(names({ people: "9".repeat(400) })).toEqual([]);
  });
});
