export const equipmentKinds = ["screen", "whiteboard", "video"] as const;

export type Equipment = (typeof equipmentKinds)[number];

export const equipmentNames: Record<Equipment, string> = {
  screen: "Screen",
  whiteboard: "Whiteboard",
  video: "Video conferencing",
};

export type Room = {
  name: string;
  capacity: number;
  equipment: readonly Equipment[];
};

/** The office's rooms, in the order they are shown. A sample list until the real one replaces it. */
export const rooms: readonly Room[] = [
  { name: "Room A", capacity: 4, equipment: ["screen"] },
  { name: "Room B", capacity: 6, equipment: ["whiteboard"] },
  { name: "Room C", capacity: 8, equipment: ["screen", "whiteboard"] },
  { name: "Room D", capacity: 12, equipment: ["screen", "video"] },
  { name: "Room E", capacity: 20, equipment: ["screen", "whiteboard", "video"] },
];

export type RoomFilters = {
  /** The number of people as it is in the address, valid or not; empty when missing. */
  peopleText: string;
  /** The number of people when it is valid; null means no limit. */
  people: number | null;
  peopleInvalid: boolean;
  equipment: Equipment[];
};

type QueryValue = string | string[] | undefined;

/** Reads the filters from the address's query parameters. Of a repeated `people`, the first one counts. */
export function parseRoomFilters(query: { people?: QueryValue; equipment?: QueryValue }): RoomFilters {
  const peopleText = [query.people ?? ""].flat()[0] ?? "";
  const people = /^[0-9]+$/.test(peopleText) && Number(peopleText) >= 1 ? Number(peopleText) : null;
  const wanted = [query.equipment ?? []].flat();
  return {
    peopleText,
    people,
    peopleInvalid: peopleText !== "" && people === null,
    equipment: equipmentKinds.filter((kind) => wanted.includes(kind)),
  };
}

/** The rooms that hold the number of people and have all of the equipment. */
export function findRooms({ people, equipment }: Pick<RoomFilters, "people" | "equipment">): Room[] {
  return rooms.filter(
    (room) =>
      (people === null || room.capacity >= people) && equipment.every((kind) => room.equipment.includes(kind)),
  );
}
