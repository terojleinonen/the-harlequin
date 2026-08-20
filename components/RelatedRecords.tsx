import Link from "next/link";
import { ArchiveRecord, getRecordHref, getRecordTitle } from "@/lib/archive";
import styles from "./RelatedRecords.module.css";
export default function RelatedRecords({
  records,
}: {
  records: ArchiveRecord[];
}) {
  if (!records.length) return null;
  return (
    <section className={styles.related}>
      <h2>Linked Records</h2>
      <div className={styles.grid}>
        {records.map((record) => (
          <Link
            key={`${record.type}-${record.id}`}
            href={getRecordHref(record)}
            className={styles.link}
          >
            <span>{record.type}</span>
            <strong>{getRecordTitle(record)}</strong>
          </Link>
        ))}
      </div>
    </section>
  );
}
