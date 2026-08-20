"use client";

import styles from "./ActionCard.module.css";

type Archive = {
  documents: number;
  photographs: number;
  blueprints: number;
  investigations: number;
};

type Props = {
  title: string;
  archive: Archive;

  onOpen?: () => void;
};

export default function ActionCard({
  title,
  archive,
  onOpen,
}: Props) {
  const {
    documents,
    photographs,
    blueprints,
    investigations,
  } = archive;

  return (
    <section className={styles.card}>
      <span className={styles.kicker}>
        Archive File
      </span>

      <h3>{title}</h3>

      <div className={styles.stats}>
        <Stat
          label="Documents"
          value={documents}
        />

        <Stat
          label="Photographs"
          value={photographs}
        />

        <Stat
          label="Blueprints"
          value={blueprints}
        />

        <Stat
          label="Investigations"
          value={investigations}
        />
      </div>

      <button
        className={styles.button}
        onClick={onOpen}
      >
        Open Archive →
      </button>
    </section>
  );
}

function Stat({
  label,
  value,
}: {
  label: string;
  value: number;
}) {
  return (
    <div className={styles.stat}>
      <strong>{value}</strong>

      <span>{label}</span>
    </div>
  );
}