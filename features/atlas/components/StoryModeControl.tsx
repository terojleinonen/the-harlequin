import type { AtlasEpisode } from "../data/episodes";
import styles from "./StoryModeControl.module.css";

type Props = {
  episodes: AtlasEpisode[];
  activeId: string;
  onChange: (id: string) => void;
};

export default function StoryModeControl({ episodes, activeId, onChange }: Props) {
  const index = Math.max(0, episodes.findIndex(({ id }) => id === activeId));
  const episode = episodes[index];

  return (
    <section className={styles.panel} aria-label="Season One story progress">
      <div className={styles.heading}>
        <span>Story mode · Season One</span>
        <strong>Episode {episode.episode}: {episode.name}</strong>
      </div>

      <div className={styles.progress} role="group" aria-label="Choose episode">
        {episodes.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-label={`Episode ${item.episode}: ${item.name}`}
            aria-pressed={item.id === activeId}
            className={item.id === activeId ? styles.active : ""}
            onClick={() => onChange(item.id)}
          >
            {item.episode}
          </button>
        ))}
      </div>

      <p>{episode.summary}</p>
      <small>{index + 1} of {episodes.length} · highlighted locations are active in this episode</small>
    </section>
  );
}
