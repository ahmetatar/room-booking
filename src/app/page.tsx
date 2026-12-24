import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
      <h1 data-testid="app-title">Room Booking</h1>
    </main>
  );
}
