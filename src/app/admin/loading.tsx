import styles from "./loading.module.css";

/** Keep the admin shell responsive while an admin screen is loading. */
export default function AdminLoading() {
  return (
    <main className={styles.page} aria-busy="true" aria-label="Loading admin screen">
      <p className={styles.status} role="status">Loading admin screen</p>
      <span className={`${styles.block} ${styles.heading}`} aria-hidden="true" />
      <span className={`${styles.block} ${styles.lead}`} aria-hidden="true" />
      <div className={styles.panel} aria-hidden="true">
        <span className={`${styles.block} ${styles.row}`} />
        <span className={`${styles.block} ${styles.row}`} />
        <span className={`${styles.block} ${styles.row}`} />
      </div>
    </main>
  );
}
