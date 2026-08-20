import Link from "next/link";
import {
  getRecordHref,
  getRecordTitle,
  type ArchiveRecord,
} from "@/lib/archive";
import styles from "../styles/EvidenceCard.module.css";

export default function EvidenceCard({ record }: { record: ArchiveRecord }) {
  return (
    <Link href={getRecordHref(record)} className={styles.card}>
      <span className={styles.pin} />

      <div className={styles.meta}>{record.type}</div>
      {record.image && (
        <div className={styles.thumbnail}>
          <img src={record.image} alt="" />
        </div>
      )}

      <h3>{getRecordTitle(record)}</h3>

      <p>
        {record.summary ?? record.description ?? "Restricted archive record."}
      </p>

      <span className={styles.link}>View file →</span>
    </Link>
  );
}
