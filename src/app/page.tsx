import { Suspense } from "react";
import { equipmentKinds, equipmentNames, findRooms, parseRoomFilters } from "../lib/rooms";
import { FilterForm } from "./filter-form";
import styles from "./page.module.css";

export default function Home({ searchParams }: PageProps<"/">) {
  return (
    <main className={styles.main}>
      <h1 data-testid="app-title">Room Booking</h1>
      <Suspense>
        <Rooms searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function Rooms({ searchParams }: Pick<PageProps<"/">, "searchParams">) {
  const filters = parseRoomFilters(await searchParams);
  const listed = findRooms(filters);

  return (
    <>
      <FilterForm className={styles.filters}>
        <div className={styles.people}>
          <label htmlFor="people">Number of people</label>
          <input
            id="people"
            name="people"
            type="text"
            inputMode="numeric"
            defaultValue={filters.peopleText}
            aria-invalid={filters.peopleInvalid}
            aria-describedby={filters.peopleInvalid ? "people-error" : undefined}
            className={styles.input}
            data-testid="people-input"
          />
          {filters.peopleInvalid && (
            <p id="people-error" className={styles.error} data-testid="people-error">
              Enter a whole number of people, 1 or more.
            </p>
          )}
        </div>
        <fieldset className={styles.equipment}>
          <legend>Equipment</legend>
          {equipmentKinds.map((kind) => (
            <label key={kind} className={styles.option}>
              <input
                type="checkbox"
                name="equipment"
                value={kind}
                defaultChecked={filters.equipment.includes(kind)}
                className={styles.checkbox}
                data-testid={`equipment-${kind}`}
              />
              {equipmentNames[kind]}
            </label>
          ))}
        </fieldset>
        <button type="submit" className={styles.apply} data-testid="filter-apply">
          Show rooms
        </button>
      </FilterForm>

      {listed.length === 0 ? (
        <p data-testid="no-rooms">No rooms match these filters.</p>
      ) : (
        <ul className={styles.rooms}>
          {listed.map((room) => (
            <li key={room.name} className={styles.room} data-testid="room-card">
              <h2 className={styles.name} data-testid="room-name">
                {room.name}
              </h2>
              <p className={styles.capacity} data-testid="room-capacity">
                {room.capacity} people
              </p>
              <ul className={styles.tags}>
                {room.equipment.map((kind) => (
                  <li key={kind} className={styles.tag} data-testid="room-equipment">
                    {equipmentNames[kind]}
                  </li>
                ))}
              </ul>
              {/* Not a Link: a full load always opens a fresh form, while Next.js keeps a left page's state. */}
              <a
                href={`/book?${new URLSearchParams({ room: room.name })}`}
                className={styles.book}
                data-testid="book-link"
              >
                Book {room.name}
              </a>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
