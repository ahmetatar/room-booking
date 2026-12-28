import { io } from "next/cache";
import Link from "next/link";
import { Suspense } from "react";
import { rooms } from "../../lib/rooms";
import { BookingForm } from "./booking-form";
import styles from "./page.module.css";

export default function Book({ searchParams }: PageProps<"/book">) {
  return (
    <main className={styles.main}>
      <Link href="/" className={styles.back} data-testid="rooms-link">
        All rooms
      </Link>
      <h1>Book a room</h1>
      <Suspense>
        <Form searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function Form({ searchParams }: Pick<PageProps<"/book">, "searchParams">) {
  const wanted = [(await searchParams).room].flat()[0];
  const room = rooms.find(({ name }) => name === wanted)?.name ?? "";
  await io(); // a new id for every request, never a prerendered one
  return <BookingForm room={room} formId={crypto.randomUUID()} />;
}
