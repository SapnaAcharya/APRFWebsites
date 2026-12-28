import styles from "./loading.module.css";

/** Lightweight fallback shown while a public route is rendering. */
export default function Loading() {
  return (
    <main className={styles.page} aria-busy="true" aria-label="Loading APRF page">
      <p className={styles.status} role="status">Loading page</p>
      <div className={styles.hero} aria-hidden="true">
        <span className={`${styles.block} ${styles.eyebrow}`} />
        <span className={`${styles.block} ${styles.title}`} />
        <span className={`${styles.block} ${styles.copy}`} />
        <span className={`${styles.block} ${styles.action}`} />
      </div>
      <div className={styles.content} aria-hidden="true">
        <span className={`${styles.block} ${styles.sectionTitle}`} />
        <div className={styles.cards}>
          <span className={`${styles.block} ${styles.card}`} />
          <span className={`${styles.block} ${styles.card}`} />
          <span className={`${styles.block} ${styles.card}`} />
        </div>
      </div>
    </main>
  );
}
