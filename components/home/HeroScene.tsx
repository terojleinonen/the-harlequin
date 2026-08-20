import Link from "next/link";
import styles from "./styles/HeroScene.module.css";

const episodes = [
  { number: "01", title: "The Light on the Hill", image: "/images/episodes/s01e01-light-on-the-hill-v1.webp" },
  { number: "03", title: "Mirror Hall", image: "/images/episodes/s01e03-mirror-hall-v1.webp" },
  { number: "05", title: "Room 17", image: "/images/episodes/s01e05-room-17-v1.webp" },
];

const characters = [
  { name: "Ethan Graves", role: "The man who left", image: "/images/characters/ethan-graves-campaign-v1.webp", href: "/characters/ethan-graves" },
  { name: "Sarah Holt", role: "The woman who stayed", image: "/images/characters/sarah-holt-campaign-v1.webp", href: "/characters/sarah-holt" },
  { name: "Noah Bishop", role: "The boy who sees everything", image: "/images/characters/noah-bishop-campaign-v1.webp", href: "/characters/noah-bishop" },
  { name: "Evelyn Bishop", role: "The keeper of costumes", image: "/images/characters/evelyn-bishop-campaign-v1.webp", href: "/characters/evelyn-bishop" },
  { name: "Elias Mercer", role: "The caretaker", image: "/images/characters/elias-mercer-campaign-v1.webp", href: "/characters/elias-mercer" },
];

export default function HeroScene() {
  return (
    <main className={styles.home}>
      <section className={styles.hero} aria-labelledby="season-title">
        <div className={styles.heroWash} />
        <div className={styles.heroContent}>
          <p className={styles.seriesLabel}>An anthology series</p>
          <p className={styles.seasonLabel}>Season One · Mercy Harbor</p>
          <h1 id="season-title" className={styles.title}>The Harlequin</h1>
          <p className={styles.logline}>Every town performs its own version of the truth.</p>
          <div className={styles.actions}>
            <Link href="/story" className={styles.primaryAction}>Explore Season One</Link>
            <Link href="/mercy-harbor" className={styles.secondaryAction}>Enter Mercy Harbor</Link>
          </div>
        </div>
        <p className={styles.scrollCue}>The investigation begins below</p>
      </section>

      <section className={styles.premise} aria-labelledby="premise-title">
        <div className={styles.eyebrowBlock}><span>01</span><p>Season One</p></div>
        <div className={styles.premiseCopy}>
          <p className={styles.eyebrow}>A town with a memory</p>
          <h2 id="premise-title">Mercy Harbor remembers the Night of Ashes differently.</h2>
          <p>When a death draws investigator Ethan Graves back to the New England town he escaped as a child, a condemned theater, altered records and a sheriff guarding her father&apos;s legacy begin telling incompatible versions of the same tragedy.</p>
          <Link href="/story" className={styles.textLink}>Discover the story <span>→</span></Link>
        </div>
      </section>

      <section className={styles.characters} aria-labelledby="characters-title">
        <header className={styles.sectionHeader}>
          <div><p className={styles.eyebrow}>The people of Mercy Harbor</p><h2 id="characters-title">Everyone has a role.</h2></div>
        </header>
        <div className={styles.characterRail}>
          {characters.map((character, index) => (
            <Link href={character.href} className={styles.characterCard} key={character.name}>
              <img src={character.image} alt="" />
              <div className={styles.characterShade} />
              <span className={styles.characterNumber}>0{index + 1}</span>
              <div className={styles.characterMeta}>
                <p>{character.role}</p>
                <h3>{character.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className={styles.episodes} aria-labelledby="episodes-title">
        <header className={styles.sectionHeader}>
          <div><p className={styles.eyebrow}>Eight episodes · One confession</p><h2 id="episodes-title">Season One</h2></div>
          <Link href="/story" className={styles.textLink}>View all episodes <span>→</span></Link>
        </header>
        <div className={styles.episodeGrid}>
          {episodes.map((episode) => (
            <Link href="/story" className={styles.episodeCard} key={episode.number}>
              <img src={episode.image} alt="" />
              <div className={styles.episodeShade} />
              <div className={styles.episodeMeta}><span>Episode {episode.number}</span><h3>{episode.title}</h3></div>
            </Link>
          ))}
        </div>
      </section>

      <section className={styles.world} aria-labelledby="world-title">
        <div className={styles.worldImage} role="img" aria-label="The Grand Meridian theater overlooking Mercy Harbor" />
        <div className={styles.worldCopy}>
          <p className={styles.eyebrow}>Beyond the season</p>
          <h2 id="world-title">The town keeps its own archive.</h2>
          <p>Follow the streets, evidence and conflicting testimony as each episode unlocks another layer of Mercy Harbor. The deeper experience contains story spoilers.</p>
          <div className={styles.worldLinks}>
            <Link href="/mercy-harbor">Explore the atlas</Link>
            <Link href="/archive">Open the archive</Link>
            <Link href="/evidence">Follow the investigation</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
