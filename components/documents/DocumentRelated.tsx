import Link from "next/link";

import { findRecordById, getRecordHref, getRecordTitle } from "@/lib/archive";

import styles from "./DocumentRelated.module.css";

type Props = {
  document: {
    relatedCharacters?: string[];
    relatedLocations?: string[];
    relatedEvents?: string[];
    relatedArtifacts?: string[];
  };
};

export default function DocumentRelated({ document }: Props) {
  const relatedIds = [
    ...(document.relatedCharacters ?? []),
    ...(document.relatedLocations ?? []),
    ...(document.relatedEvents ?? []),
    ...(document.relatedArtifacts ?? []),
  ];

  const relatedRecords = relatedIds
    .map((id) => findRecordById(id))
    .filter(Boolean);

  if (relatedRecords.length === 0) {
    return null;
  }

  return (
    <section className={styles.related}>
      <h2>Related Records</h2>

      <div className={styles.grid}>
        {relatedRecords.map((record) => {
          if (!record) return null;

          return (
            <Link
              key={`${record.type}-${record.id}`}
              href={getRecordHref(record)}
              className={styles.card}
            >
              <span className={styles.type}>{record.type}</span>

              <strong className={styles.title}>{getRecordTitle(record)}</strong>

              {record.summary && (
                <p className={styles.summary}>{record.summary}</p>
              )}
            </Link>
          );
        })}
      </div>
    </section>
  );
}
