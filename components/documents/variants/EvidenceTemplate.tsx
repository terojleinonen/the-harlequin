import styles from "./EvidenceTemplate.module.css";
import PhotoComparison from "../evidence/PhotoComparison";

type Difference = {
  title: string;
  description: string;
};

type DocumentType = {
  title?: string;
  content: string;
  comparisonImages?: string[];
  differences?: Difference[];
};

export default function EvidenceTemplate({document,}: {document: DocumentType;}) {
  
  return (
    <section className={styles.evidence}>
      <div className={styles.label}>EVIDENCE ANALYSIS</div>

      <div className={styles.note}>
        {document.content
          .split("\n")
          .filter(Boolean)
          .map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
      </div>

      <div className={styles.annotations}>
        <div>BACKGROUND FIGURES INCONSISTENT</div>
        <div>NEGATIVE NOT FOUND</div>
        <div>SUBJECT UNKNOWN</div>
      </div>

      {document.comparisonImages && document.comparisonImages.length >= 2 && (
        <PhotoComparison
          before={document.comparisonImages[0]}
          after={document.comparisonImages[1]}
          differences={document.differences ?? []}
        />
      )}
    </section>
  );
}
