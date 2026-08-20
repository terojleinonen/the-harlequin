import styles from "../styles/EvidenceBoard.module.css";
import Link from "next/link";
import type { EvidenceBoardData } from "@/lib/boards";
import EvidenceColumn from "./EvidenceColumn";
import ConnectionLayer from "./ConnectionLayer";
import InvestigatorNotes from "./InvestigatorNotes";

export default function EvidenceBoard({ board }: { board: EvidenceBoardData }) {
  return (
    <main className={styles.page}>
      <section className={styles.board}>
        <ConnectionLayer />
        <nav className={styles.boardNav} aria-label="Investigation navigation">
          <Link href="/evidence">← All investigations</Link>
        </nav>
        <header className={styles.header}>
          <div className={styles.fileTag}>MERCY HARBOR ARCHIVE</div>

          <div>
            <p>{board.status}</p>
            <h1>{board.title}</h1>
            <span>{board.subtitle}</span>
          </div>
        </header>

        <div className={styles.columns}>
          {board.columns.map((column) => (
            <EvidenceColumn key={column.id} column={column} />
          ))}
        </div>
        <InvestigatorNotes notes={board.notes} />

        <aside className={styles.questions}>
          <h2>Open Questions</h2>

          <ul>
            {board.questions.map((question) => (
              <li key={question}>{question}</li>
            ))}
          </ul>
        </aside>
      </section>
    </main>
  );
}
