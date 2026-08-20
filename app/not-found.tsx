import Link from "next/link";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <main className={styles.page}>
      <div className={styles.content}>
        <p className={styles.kicker}>Archive Record · 404</p>
        <h1>The file is missing.</h1>
        <p className={styles.description}>
          Mercy Harbor keeps careful records of the stories it wants remembered.
          This is not one of them.
        </p>
        <div className={styles.links}>
          <Link href="/">Return to Mercy Harbor</Link>
          <Link href="/archive">Search the Archive</Link>
        </div>
      </div>
    </main>
  );
}
