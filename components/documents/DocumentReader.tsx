import styles from "./DocumentReader.module.css";

import DocumentHeader from "./DocumentHeader";
import DocumentMetadata from "./DocumentMetadata";
import DocumentRelated from "./DocumentRelated";
import EvidenceStamp from "./EvidenceStamp";
import WitnessTemplate from "./variants/WitnessTemplate";
import OfficialTemplate from "./variants/OfficialTemplate";
import EvidenceTemplate from "./variants/EvidenceTemplate";

type Difference = {
  title: string;
  description: string;
};

type DocumentRecord = {
  id: string;

  type: "document";

  classification:
    | "Witness"
    | "Official"
    | "Evidence"
    | "News"
    | "Church"
    | "Archive"
    | "Technical"
    | "Municipal";

  title: string;
  date: string;
  status: string;
  author: string;
  summary?: string;
  image?: string;
  content: string;
  comparisonImages?: string[];
  differences?: Difference[];
  annotations?: string[];
  relatedCharacters?: string[];
  relatedLocations?: string[];
  relatedEvents?: string[];
  relatedArtifacts?: string[];
};

function Variant({ document }: { document: DocumentRecord }) {
  switch (document.classification) {
    case "Witness":
      return <WitnessTemplate document={document} />;

    case "Official":
      return <OfficialTemplate document={document} />;

    case "Evidence":
      return <EvidenceTemplate document={document} />;

    default:
      return (
        <section>
          {document.content
            .split("\n")
            .filter(Boolean)
            .map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
        </section>
      );
  }
}

export default function DocumentReader({
  document,
}: {
  document: DocumentRecord;
}) {
  return (
    <article className={styles.reader}>
      <div className={styles.paper}>
        <EvidenceStamp status={document.status} />

        <DocumentHeader document={document} />

        <DocumentMetadata document={document} />

        {document.image && (
          <figure className={styles.documentImage}>
            <img
              src={document.image}
              alt={`${document.title} — photographed archive document`}
              loading="eager"
            />
          </figure>
        )}

        <Variant document={document} />

        <DocumentRelated document={document} />
      </div>
    </article>
  );
}
