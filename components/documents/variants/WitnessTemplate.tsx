import styles from "./WitnessTemplate.module.css";

export default function WitnessTemplate({ document }: { document: any }) {
  return (
    <section className={styles.sheet}>
      <header className={styles.header}>
        MERCY HARBOR SHERIFF'S DEPARTMENT
      </header>

      <div className={styles.caseNumber}>CASE FILE</div>

      <div className={styles.metadata}>
        <div>
          <span>Date</span>
          <strong>{document.date}</strong>
        </div>

        <div>
          <span>Status</span>
          <strong>{document.status}</strong>
        </div>
      </div>

      <div className={styles.statement}>{document.content}</div>

      <footer className={styles.signature}>Recorded by Deputy Clerk</footer>
    </section>
  );
}
