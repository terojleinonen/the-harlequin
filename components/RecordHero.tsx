import Image from "next/image";
import { ArchiveRecord, getRecordTitle } from "@/lib/archive";
import styles from "./RecordHero.module.css";
export default function RecordHero({ record }: { record: ArchiveRecord }) {
  return (
    <header className={styles.hero}>
      <div className={styles.image}>
        {record.image && (
          <Image
            src={record.image}
            alt={`${getRecordTitle(record)} ${record.type} archive image`}
            fill
            priority
            sizes="(max-width: 850px) 100vw, 46vw"
            className={styles.img}
          />
        )}
        {!record.image && (
          <div className={styles.placeholder} aria-hidden="true">
            <span>Mercy Harbor Archive</span>
            <strong>{record.type.slice(0, 1)}</strong>
            <small>Visual record restricted</small>
          </div>
        )}
      </div>
      <div className={styles.copy}>
        <span className={styles.kicker}>
          {record.type} / {record.status ?? "archived"}
        </span>
        <h1>{getRecordTitle(record)}</h1>
        <p>
          {record.summary ?? record.description ?? "Restricted archive record."}
        </p>
      </div>
    </header>
  );
}
