"use client";

import styles from "./QuoteCard.module.css";

type Props = {
  quote?: string;
  source?: string;
};

export default function QuoteCard({
  quote,
  source,
}: Props) {
  if (!quote) return null;

  return (
    <section className={styles.card}>
      <span className={styles.label}>
        Archivist's Note
      </span>

      <blockquote className={styles.quote}>
        “{quote}”
      </blockquote>

      {source && (
        <footer className={styles.source}>
          — {source}
        </footer>
      )}
    </section>
  );
}