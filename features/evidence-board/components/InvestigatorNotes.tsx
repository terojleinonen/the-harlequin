import styles from "../styles/InvestigatorNotes.module.css";

const noteClasses = [styles.note1, styles.note2, styles.note3, styles.note4];

export default function InvestigatorNotes({ notes }: { notes: string[] }) {
  return (
    <>
      {notes.slice(0, 4).map((note, index) => (
        <div key={note} className={`${styles.note} ${noteClasses[index]}`}>
          {note}
        </div>
      ))}
    </>
  );
}
