import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import RelatedRecords from "@/components/RelatedRecords";
import RelatedUniverse from "@/components/related/RelatedUniverse";
import { getRecord, getRelatedRecords, getRecordTitle } from "@/lib/archive";
import { getUniverseLinks } from "@/lib/universe";
import styles from "./page.module.css";

type PageProps = { params: Promise<{ id: string }> };

function textValue(value: unknown) {
  return typeof value === "string" && value.trim() ? value : null;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const record = getRecord("character", id);
  if (!record) return {};
  const title = getRecordTitle(record);
  const description = record.summary ?? record.description ?? `Meet ${title} from The Harlequin: Season One.`;

  return {
    title,
    description,
    openGraph: {
      title: `${title} — The Harlequin`,
      description,
      type: "profile",
      images: record.image ? [{ url: record.image, alt: `${title} character portrait` }] : [],
    },
  };
}

export default async function CharacterDetailPage({ params }: PageProps) {
  const { id } = await params;
  const record = getRecord("character", id);
  if (!record) notFound();

  const related = getRelatedRecords(record);
  const links = getUniverseLinks(record.id);
  const name = getRecordTitle(record);
  const occupation = textValue(record.occupation);
  const mask = textValue(record.mask);
  const truth = textValue(record.truth);
  const coreWound = textValue(record.coreWound);
  const greatestFear = textValue(record.greatestFear);
  const greatestDesire = textValue(record.greatestDesire);
  const quotes = Array.isArray(record.quotes) ? record.quotes.filter((quote): quote is string => typeof quote === "string") : [];
  const arc = record.arc && typeof record.arc === "object" && !Array.isArray(record.arc)
    ? record.arc as Record<string, unknown>
    : null;
  const arcSteps = arc ? [textValue(arc.start), textValue(arc.middle), textValue(arc.end)].filter((step): step is string => Boolean(step)) : [];

  const questions = [
    mask && {
      question: "What does Mercy Harbor see?",
      answer: `${name} moves through the town as ${mask.toLowerCase()}. It is the role other people understand — and the one the season begins to test.`,
    },
    truth && {
      question: "What remains unsaid?",
      answer: truth,
    },
    (greatestDesire || greatestFear) && {
      question: "What is at stake?",
      answer: [greatestDesire && `The desire: ${greatestDesire}`, greatestFear && `The fear: ${greatestFear}`].filter(Boolean).join(" "),
    },
    coreWound && {
      question: "What follows them into the story?",
      answer: coreWound,
    },
  ].filter((item): item is { question: string; answer: string } => Boolean(item));

  return (
    <main>
      <article className={styles.profile}>
        <header className={styles.hero}>
          <figure className={styles.portraitStage}>
            {record.image ? (
              <>
                <Image src={record.image} alt="" fill priority sizes="(max-width: 900px) 100vw, 52vw" className={styles.portraitBackdrop} aria-hidden="true" />
                <div className={styles.portraitShade} />
                <Image
                  src={record.image}
                  alt={occupation ? `${name}, ${occupation}` : `${name}, a character in The Harlequin`}
                  fill
                  priority
                  sizes="(max-width: 900px) 100vw, 52vw"
                  className={styles.portrait}
                />
              </>
            ) : (
              <div className={styles.placeholder} aria-hidden="true"><span>Portrait restricted</span><strong>{name.slice(0, 1)}</strong></div>
            )}
            <figcaption>Season One portrait · Mercy Harbor</figcaption>
          </figure>

          <div className={styles.heroCopy}>
            <nav aria-label="Breadcrumb"><Link href="/archive">Archive</Link><span aria-hidden="true">/</span><span>Character profile</span></nav>
            <p className={styles.issue}>The Harlequin · Season One</p>
            <h1>{name}</h1>
            {occupation && <p className={styles.role}>{occupation}</p>}
            <p className={styles.deck}>{record.summary ?? record.description ?? "Restricted character profile."}</p>
            <dl className={styles.heroFacts}>
              {typeof record.age === "number" && <div><dt>Age</dt><dd>{record.age}</dd></div>}
              {record.status && <div><dt>Status</dt><dd>{record.status}</dd></div>}
              {textValue(record.symbol) && <div><dt>Motif</dt><dd>{String(record.symbol)}</dd></div>}
            </dl>
          </div>
        </header>

        <section className={styles.editorial} aria-labelledby="character-study-title">
          <aside className={styles.studyCard}>
            <p>Character study</p>
            <h2 id="character-study-title">Public role.<br />Private truth.</h2>
            <dl>
              {mask && <div><dt>The mask</dt><dd>{mask}</dd></div>}
              {truth && <div><dt>The truth</dt><dd>{truth}</dd></div>}
              {textValue(record.color) && <div><dt>Visual signature</dt><dd>{String(record.color)}</dd></div>}
            </dl>
            {arcSteps.length > 0 && (
              <div className={styles.arc}>
                <span>Season arc</span>
                <ol>{arcSteps.map((step, index) => <li key={`${step}-${index}`}>{step}</li>)}</ol>
              </div>
            )}
          </aside>

          <div className={styles.featureCopy}>
            <p className={styles.eyebrow}>Mercy Harbor Review · Character profile</p>
            <h2>Inside the role</h2>
            <p className={styles.lede}>{record.summary ?? record.description ?? "The surviving profile remains incomplete."}</p>

            {quotes.length > 0 && <blockquote>“{quotes[0]}”</blockquote>}

            <div className={styles.questions}>
              {questions.map((item) => (
                <section key={item.question}>
                  <h3>{item.question}</h3>
                  <p>{item.answer}</p>
                </section>
              ))}
            </div>

            {quotes.length > 1 && (
              <section className={styles.ownWords} aria-labelledby="own-words-title">
                <p>In their own words</p>
                <h2 id="own-words-title">“{quotes[1]}”</h2>
              </section>
            )}

            <RelatedRecords records={related} />
            <RelatedUniverse mythology={links.mythology} episodes={links.episodes} investigations={links.investigations} />
          </div>
        </section>
      </article>
    </main>
  );
}
