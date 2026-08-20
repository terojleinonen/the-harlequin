import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Season One Dossier — The Cost of Truth",
  description:
    "The official Season One dossier for The Harlequin, a supernatural crime anthology set in Mercy Harbor.",
  openGraph: {
    title: "The Harlequin — Season One Dossier",
    description:
      "Meet the people, place, and central mystery behind Season One: The Cost of Truth.",
    images: [
      {
        url: "/opengraph-image.jpg",
        width: 1672,
        height: 938,
        alt: "The Grand Meridian Theater overlooking Mercy Harbor",
      },
    ],
  },
};

const cast = [
  {
    id: "sarah-holt",
    name: "Sarah Holt",
    role: "Sheriff of Mercy Harbor",
    image: "/images/characters/sarah-holt-campaign-v1.webp",
    alt: "Sheriff Sarah Holt stands in her office beside a rain-covered window.",
    description:
      "A lifelong protector forced to decide whether saving Mercy Harbor means defending its people or exposing what they buried.",
  },
  {
    id: "ethan-graves",
    name: "Ethan Graves",
    role: "Former FBI Behavioral Analyst",
    image: "/images/characters/ethan-graves-campaign-v1.webp",
    alt: "Ethan Graves stands beside a rain-covered hotel window overlooking the harbor.",
    description:
      "He returns after twenty-four years to investigate a death, only to discover that the case remembers him.",
  },
  {
    id: "noah-bishop",
    name: "Noah Bishop",
    role: "Observer · Researcher",
    image: "/images/characters/noah-bishop-campaign-v1.webp",
    alt: "Noah Bishop studies records inside the Mercy Harbor historical archive.",
    description:
      "A quiet local historian whose eye for patterns exposes connections the town has learned not to see.",
  },
  {
    id: "evelyn-bishop",
    name: "Evelyn Bishop",
    role: "Former Costume Designer",
    image: "/images/characters/evelyn-bishop-campaign-v1.webp",
    alt: "Evelyn Bishop stands among preserved costumes inside the Grand Meridian.",
    description:
      "The keeper of the theater’s costumes, records, and forty years of deliberate silence.",
  },
  {
    id: "elias-mercer",
    name: "Elias Mercer",
    role: "Caretaker · Age Unverified",
    image: "/images/characters/elias-mercer-campaign-v1.webp",
    alt: "Elias Mercer holds a ring of keys in a dim Grand Meridian corridor.",
    description:
      "The Grand Meridian’s caretaker appears in photographs taken decades apart without having visibly aged.",
  },
];

const testimony = [
  { source: "Witness statement", quote: "It was a performer." },
  { source: "Archive record", quote: "It was a tradition." },
  { source: "Town history", quote: "It was always here." },
  { source: "Official position", quote: "No such individual existed." },
];

export default function DossierPage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero} aria-labelledby="dossier-title">
        <Image
          className={styles.heroImage}
          src="/hero/mercy-harbor-season-one-key-art.webp"
          alt="Rain falls over Mercy Harbor as the illuminated Grand Meridian Theater watches from the hill."
          fill
          sizes="100vw"
          preload
        />
        <div className={styles.heroShade} />
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>Series Dossier · File 01</p>
          <h1 id="dossier-title">
            <span>A Supernatural Crime Anthology</span>
            The Harlequin
          </h1>
          <p className={styles.heroLead}>
            Every town performs a version of the truth.
            <br />
            Mercy Harbor has forgotten where the performance ends.
          </p>
          <dl className={styles.heroFacts} aria-label="Season One facts">
            <div><dt>Season</dt><dd>The Cost of Truth</dd></div>
            <div><dt>Setting</dt><dd>Mercy Harbor, New England</dd></div>
            <div><dt>Format</dt><dd>Eight chapters</dd></div>
            <div><dt>Case year</dt><dd>2026</dd></div>
          </dl>
          <div className={styles.heroActions}>
            <Link href="/story">Open Season One <span aria-hidden="true">→</span></Link>
            <a href="#dossier-index">Read the dossier <span aria-hidden="true">↓</span></a>
          </div>
        </div>
      </section>

      <nav className={styles.dossierIndex} id="dossier-index" aria-label="Season dossier sections">
        <a href="#anthology"><span>01</span> The Anthology</a>
        <a href="#season-case"><span>02</span> Season Case</a>
        <a href="#ensemble"><span>03</span> Principal Ensemble</a>
        <a href="#mercy-harbor"><span>04</span> Mercy Harbor</a>
        <a href="#subject"><span>05</span> The Harlequin</a>
      </nav>

      <section className={styles.anthology} id="anthology" aria-labelledby="anthology-title">
        <div className={styles.sectionNumber} aria-hidden="true">01</div>
        <div className={styles.anthologyHeading}>
          <p className={styles.kicker}>The series format</p>
          <h2 id="anthology-title">One title.<br />A different truth each season.</h2>
        </div>
        <div className={styles.anthologyCopy}>
          <p className={styles.lead}>
            The Harlequin is an anthology of self-contained supernatural crime stories.
            Each season enters a new community, a new investigation, and a new cast of
            people performing the roles their home has assigned them.
          </p>
          <p>
            The crimes change. The setting changes. What remains is the question at the
            center of the series: what happens when a shared performance becomes more
            powerful than the truth?
          </p>
          <dl className={styles.formatFacts}>
            <div><dt>Structure</dt><dd>Standalone seasonal case</dd></div>
            <div><dt>Genre</dt><dd>Psychological crime · Supernatural horror</dd></div>
            <div><dt>Perspective</dt><dd>Investigation, memory, and collective denial</dd></div>
          </dl>
        </div>
      </section>

      <section className={styles.caseSection} id="season-case" aria-labelledby="case-title">
        <div className={styles.caseVisual}>
          <Image
            src="/images/episodes/s01e01-light-on-the-hill-v1.webp"
            alt="Two figures face the illuminated stage inside the abandoned Grand Meridian Theater."
            fill
            sizes="(max-width: 900px) 100vw, 52vw"
          />
          <span>Season One · Public case file</span>
        </div>
        <div className={styles.caseCopy}>
          <p className={styles.kicker}>Season One · The Cost of Truth</p>
          <h2 id="case-title">The Mercy Harbor case</h2>
          <p className={styles.lead}>
            When Matthew Vale is found dead on the Grand Meridian stage, former FBI
            analyst Ethan Graves returns to the harbor town he left twenty-four years ago.
          </p>
          <p>
            Sheriff Sarah Holt’s investigation begins to reopen the Night of Ashes, the
            1987 theater fire Mercy Harbor survived by agreeing on a story that may never
            have been true.
          </p>
          <dl className={styles.caseFacts}>
            <div><dt>Inciting incident</dt><dd>Death on the Grand Meridian stage</dd></div>
            <div><dt>Historical case</dt><dd>The Night of Ashes · October 14, 1987</dd></div>
            <div><dt>Primary investigators</dt><dd>Sarah Holt · Ethan Graves</dd></div>
            <div><dt>Public status</dt><dd>Active investigation</dd></div>
          </dl>
          <div className={styles.inlineLinks}>
            <Link href="/story?episode=1">Begin with Episode One →</Link>
            <Link href="/evidence">Enter the Investigation →</Link>
          </div>
        </div>
      </section>

      <section className={styles.ensemble} id="ensemble" aria-labelledby="ensemble-title">
        <header className={styles.sectionHeader}>
          <div><p className={styles.kicker}>Principal ensemble</p><h2 id="ensemble-title">People carrying the case</h2></div>
          <p>Everyone in Mercy Harbor has a public role. The investigation begins when those roles stop holding.</p>
        </header>
        <div className={styles.castGrid}>
          {cast.map((person, index) => (
            <Link className={styles.castCard} href={`/characters/${person.id}`} key={person.id}>
              <div className={styles.castImage}>
                <Image
                  src={person.image}
                  alt={person.alt}
                  fill
                  sizes={index < 2 ? "(max-width: 720px) 100vw, 50vw" : "(max-width: 720px) 100vw, 33vw"}
                />
              </div>
              <div className={styles.castCopy}>
                <span>{person.role}</span>
                <h3>{person.name}</h3>
                <p>{person.description}</p>
                <small>Open character dossier <span aria-hidden="true">→</span></small>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className={styles.town} id="mercy-harbor" aria-labelledby="town-title">
        <div className={styles.townCopy}>
          <p className={styles.kicker}>Season setting</p>
          <h2 id="town-title">Mercy Harbor</h2>
          <p className={styles.lead}>
            A working New England harbor town built below a condemned Art Deco theater
            and around a history its residents have learned to edit together.
          </p>
          <p>
            The docks, town offices, church archives, and Grand Meridian preserve
            different versions of the same past. Every road through the investigation
            eventually climbs Theater Hill.
          </p>
          <dl className={styles.townFacts}>
            <div><dt>Grand Meridian construction</dt><dd>1924</dd></div>
            <div><dt>Theater opening</dt><dd>1927</dd></div>
            <div><dt>The Night of Ashes</dt><dd>1987</dd></div>
            <div><dt>Present investigation</dt><dd>2026</dd></div>
          </dl>
          <Link className={styles.textLink} href="/mercy-harbor">Explore the interactive town map →</Link>
        </div>
        <div className={styles.townVisual}>
          <Image
            src="/photos/mercy-harbor-waterfront.webp"
            alt="Fishing boats and waterfront buildings in Mercy Harbor under a cold blue sky."
            fill
            sizes="(max-width: 900px) 100vw, 50vw"
          />
          <span>Mercy Harbor waterfront · Archive photograph</span>
        </div>
      </section>

      <section className={styles.subject} id="subject" aria-labelledby="subject-title">
        <div className={styles.subjectVisual}>
          <Image
            src="/photos/empty-chair-stage.webp"
            alt="An empty chair faces a dimly lit stage inside the Grand Meridian."
            fill
            sizes="(max-width: 900px) 100vw, 48vw"
          />
        </div>
        <div className={styles.subjectCopy}>
          <p className={styles.kicker}>Subject dossier · Classification unresolved</p>
          <h2 id="subject-title">The Harlequin</h2>
          <p className={styles.lead}>
            The Harlequin is most clearly understood through its consequences.
            The record cannot agree whether it names a person, a role, a tradition,
            or the shape denial takes when an entire town performs it together.
          </p>
          <div className={styles.testimony} aria-label="Conflicting accounts of the Harlequin">
            {testimony.map((item) => (
              <blockquote key={item.source}>
                <p>“{item.quote}”</p>
                <cite>{item.source}</cite>
              </blockquote>
            ))}
          </div>
          <Link className={styles.textLink} href="/mythology">Examine the Mythology Map →</Link>
        </div>
      </section>

      <footer className={styles.finale}>
        <p className={styles.kicker}>The file is open</p>
        <blockquote>
          Every town keeps a story.
          <br />
          Mercy Harbor keeps a performance.
        </blockquote>
        <nav aria-label="Continue exploring The Harlequin">
          <Link href="/story">Story Atlas <span aria-hidden="true">→</span></Link>
          <Link href="/archive">Archive <span aria-hidden="true">→</span></Link>
          <Link href="/evidence">Investigation <span aria-hidden="true">→</span></Link>
        </nav>
      </footer>
    </main>
  );
}
