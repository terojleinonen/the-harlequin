import Link from "next/link";
import type { Metadata } from "next";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Investigation Boards",
  description:
    "Open the active Mercy Harbor case boards and trace the evidence connecting the Night of Ashes, Room 17, and the missing photograph.",
};

const boards = [
  {
    id: "night-of-ashes-board",
    title: "Night Of Ashes",
    subtitle:
      "The destruction of the Grand Meridian Theater and the contradictions that followed.",
    status: "ACTIVE",
  },
  {
    id: "room-17",
    title: "Room 17",
    subtitle:
      "Investigation into the missing room referenced by municipal records.",
    status: "ACTIVE",
  },
  {
    id: "missing-photograph",
    title: "Missing Photograph",
    subtitle: "Analysis of conflicting photographic evidence.",
    status: "ACTIVE",
  },
];

export default function EvidenceIndexPage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <p className={styles.kicker}>MERCY HARBOR ARCHIVE</p>

        <h1>
          Evidence
          <br />
          Boards
        </h1>

        <p className={styles.description}>
          Curated investigations connecting people, places, documents, and
          artifacts across Mercy Harbor.
        </p>
      </section>

      <section className={styles.grid}>
        {boards.map((board) => {
          const active = board.status === "ACTIVE";

          const card = (
            <>
              <div className={styles.pin} />

              <span className={styles.status}>{board.status}</span>

              <h2>{board.title}</h2>

              <p>{board.subtitle}</p>

              <span className={styles.open}>
                {active ? "Open Investigation →" : "Archive Pending"}
              </span>
            </>
          );

          return active ? (
            <Link
              key={board.id}
              href={`/evidence/${board.id}`}
              className={styles.card}
            >
              {card}
            </Link>
          ) : (
            <article
              key={board.id}
              className={`${styles.card} ${styles.disabled}`}
            >
              {card}
            </article>
          );
        })}
      </section>
    </main>
  );
}
