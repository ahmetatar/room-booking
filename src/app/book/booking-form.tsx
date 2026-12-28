"use client";

import { startTransition, useActionState, useEffect, useRef, type FormEvent } from "react";
import { endTimes, startTimes } from "../../lib/booking-rules";
import { rooms } from "../../lib/rooms";
import { book, type BookState } from "./actions";
import styles from "./page.module.css";

/**
 * Before the page's JavaScript has loaded the browser posts the form itself, and the server answers with the page and
 * the fields as they were entered. After that `onSubmit` sends it, which leaves the fields alone: React empties a form
 * that it submits through `action`.
 */
export function BookingForm({ room, formId }: { room: string; formId: string }) {
  const [state, send, isPending] = useActionState<BookState, FormData>(book, null);
  const sending = useRef(false);

  useEffect(() => {
    sending.current = false; // every answer is a new state
  }, [state]);

  if (state?.status === "confirmed") return <Confirmation booking={state} />;

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    sending.current = true;
    const form = new FormData(event.currentTarget);
    startTransition(() => send(form));
  }

  const entered = state?.entered;
  return (
    <form action={send} onSubmit={onSubmit} noValidate autoComplete="off" className={styles.form}>
      <input type="hidden" name="formId" value={formId} />
      <div className={styles.field}>
        <label htmlFor="room">Room</label>
        <select
          id="room"
          name="room"
          defaultValue={entered?.room ?? room}
          className={styles.input}
          data-testid="room-select"
        >
          <option value="">Choose a room</option>
          {rooms.map(({ name }) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </div>
      <div className={styles.field}>
        <label htmlFor="name">Your name</label>
        <input
          id="name"
          name="name"
          type="text"
          defaultValue={entered?.name}
          className={styles.input}
          data-testid="name-input"
        />
      </div>
      <div className={styles.field}>
        <label htmlFor="title">Title</label>
        <input
          id="title"
          name="title"
          type="text"
          defaultValue={entered?.title}
          className={styles.input}
          data-testid="title-input"
        />
      </div>
      <div className={styles.field}>
        <label htmlFor="day">Day</label>
        <input
          id="day"
          name="day"
          type="date"
          defaultValue={entered?.day}
          className={styles.input}
          data-testid="day-input"
        />
      </div>
      <div className={styles.times}>
        <TimeField id="start" label="Start" times={startTimes} entered={entered?.start} />
        <TimeField id="end" label="End" times={endTimes} entered={entered?.end} />
      </div>
      {/* Gone while the form is sent, so that a screen reader announces the same reason again. */}
      {state?.status === "refused" && !isPending && (
        <p role="alert" className={styles.error} data-testid="booking-error">
          {state.reason}
        </p>
      )}
      <button type="submit" className={styles.submit} data-testid="book-submit">
        Book room
      </button>
    </form>
  );
}

type TimeFieldProps = { id: "start" | "end"; label: string; times: string[]; entered: string | undefined };

function TimeField({ id, label, times, entered }: TimeFieldProps) {
  return (
    <div className={styles.field}>
      <label htmlFor={id}>{label}</label>
      <select id={id} name={id} defaultValue={entered} className={styles.input} data-testid={`${id}-select`}>
        <option value="">Choose a time</option>
        {times.map((time) => (
          <option key={time} value={time}>
            {time}
          </option>
        ))}
      </select>
    </div>
  );
}

function Confirmation({ booking }: { booking: Extract<BookState, { status: "confirmed" }> }) {
  const heading = useRef<HTMLHeadingElement>(null);

  // The button that had the focus is gone; from here a screen reader reads the confirmation.
  useEffect(() => heading.current?.focus(), []);

  return (
    <section className={styles.confirmed} data-testid="booking-confirmed">
      <h2 ref={heading} tabIndex={-1} className={styles.confirmedHeading}>
        Room booked
      </h2>
      <dl className={styles.details}>
        <dt>Room</dt>
        <dd data-testid="confirmed-room">{booking.room}</dd>
        <dt>Title</dt>
        <dd data-testid="confirmed-title">{booking.title}</dd>
        <dt>Name</dt>
        <dd data-testid="confirmed-name">{booking.name}</dd>
        <dt>Day</dt>
        <dd data-testid="confirmed-day">{booking.day}</dd>
        <dt>Time</dt>
        <dd data-testid="confirmed-time">{booking.time}</dd>
      </dl>
    </section>
  );
}
