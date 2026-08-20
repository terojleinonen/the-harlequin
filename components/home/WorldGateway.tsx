import WorldPoster from "./WorldPoster";
import styles from "./styles/WorldGateway.module.css";

export default function WorldGateway() {
  return (
    <section className={styles.section}>
      <header className={styles.header}>
        <p>Explore Mercy Harbor</p>

        <h2>Four Ways Into The Story</h2>
        <img src="/ui/gold-divider.svg" alt="" className={styles.divider} />
      </header>

      <div className={styles.grid}>
        <WorldPoster
          title="Archive"
          subtitle="Every record has a reason."
          image="/gateway/archive-poster.jpeg"
          href="/archive"
        />

        <WorldPoster
          title="Investigation"
          subtitle="Some truths refuse to stay buried."
          image="/gateway/investigation-poster.jpeg"
          href="/evidence"
        />

        <WorldPoster
          title="Mythology"
          subtitle="Some stories are older than Mercy Harbor."
          image="/gateway/mythology-poster.jpeg"
          href="/mythology"
        />

        <WorldPoster
          title="Story"
          subtitle="Every performance leaves its mark."
          image="/gateway/story-poster.jpeg"
          href="/story"
        />
      </div>
    </section>
  );
}
