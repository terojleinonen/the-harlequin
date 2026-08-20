import type { EvidenceBoardColumn } from "@/lib/boards";
import EvidenceCard from "./EvidenceCard";
import styles from "../styles/EvidenceBoard.module.css";

export default function EvidenceColumn({column,}: {column: EvidenceBoardColumn;}) {
  return (
    <section className={styles.column}>
      <h2>{column.title}</h2>

      <div className={styles.cards}>
        {column.records.map((record) => (
          <EvidenceCard key={`${record.type}-${record.id}`} record={record} />
        ))}
      </div>
    </section>
  );
}
