import type { Metadata } from "next";
import { notFound } from "next/navigation";
import RecordHero from "@/components/RecordHero";
import RelatedRecords from "@/components/RelatedRecords";
import RelatedUniverse from "@/components/related/RelatedUniverse";
import { getUniverseLinks } from "@/lib/universe";
import { getRecord, getRelatedRecords } from "@/lib/archive";
import { getRecordMetadata } from "@/lib/record-metadata";
import styles from "./page.module.css";
const TYPE = "location";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  return getRecordMetadata(TYPE, (await params).id);
}
export default async function DetailPage({params,}: {params: Promise<{ id: string }>;}) {
  const { id } = await params;
  const record = getRecord(TYPE as any, id);
  if (!record) notFound();
  const related = getRelatedRecords(record);
  const links = getUniverseLinks(record.id);
  
  return (
    <main>
      <RecordHero record={record} />
      <section className={styles.content}>
        <div className={styles.panel}>
          <h2>Archive Notes</h2>
          <dl>
            {Object.entries(record)
              .filter(
                ([key, value]) =>
                  ![
                    "id",
                    "type",
                    "image",
                    "summary",
                    "description",
                    "relatedCharacters",
                    "relatedLocations",
                    "relatedEvents",
                    "relatedArtifacts",
                  ].includes(key) && typeof value !== "object",
              )
              .map(([key, value]) => (
                <div key={key}>
                  <dt>{key}</dt>
                  <dd>{String(value)}</dd>
                </div>
              ))}
          </dl>
        </div>
        <div className={styles.statement}>
          <h2>Record Statement</h2>
          <p>
            {record.summary ??
              record.description ??
              "Restricted archive material."}
          </p>
          {"quotes" in record && Array.isArray(record.quotes) && (
            <div className={styles.quotes}>
              {(record.quotes as string[]).map((quote) => (
                <blockquote key={quote}>{quote}</blockquote>
              ))}
            </div>
          )}
          {"timeline" in record && Array.isArray(record.timeline) && (
            <div className={styles.timeline}>
              {(
                record.timeline as Array<{ time: string; description: string }>
              ).map((entry) => (
                <div key={`${entry.time}-${entry.description}`}>
                  <span>{entry.time}</span>
                  <p>{entry.description}</p>
                </div>
              ))}
            </div>
          )}
          <RelatedRecords records={related} />
          <RelatedUniverse
            mythology={links.mythology}
            episodes={links.episodes}
            investigations={links.investigations}
          />
        </div>
      </section>
    </main>
  );
}
