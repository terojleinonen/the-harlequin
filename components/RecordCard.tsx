import Image from "next/image";
import Link from "next/link";
import { ArchiveRecord } from "@/lib/archive-types";
import { getRecordHref, getRecordTitle } from "@/lib/archive-utils";
import styles from "./RecordCard.module.css";

export default function RecordCard({ record }: { record: ArchiveRecord }) {
  return (
    <Link href={getRecordHref(record)} className={styles.card}>
      <div className={styles.imageWrap}>
        {record.image && (
          <Image
            src={record.image}
            alt={`${getRecordTitle(record)} archive image`}
            fill
            sizes="420px"
            className={`${styles.image} ${record.type === "character" ? styles.characterImage : ""}`}
          />
        )}
        {!record.image && (
          <div className={styles.placeholder} aria-hidden="true">
            <span>Mercy Harbor Archive</span>
            <strong>{record.type.slice(0, 1)}</strong>
            <small>Image restricted</small>
          </div>
        )}
      </div>
      <div className={styles.body}>
        <div className={styles.meta}>
          <span>{record.type}</span>
          {record.status && <span>{record.status}</span>}
        </div>
        <h2>{getRecordTitle(record)}</h2>
        <p>
          {record.summary ?? record.description ?? "Restricted archive record."}
        </p>
      </div>
    </Link>
  );
}
