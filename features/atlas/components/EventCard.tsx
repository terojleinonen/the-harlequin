// features/atlas/components/EventCard.tsx

"use client";

import styles from "./EventCard.module.css";
import { AtlasEvent } from "../data/events";

type Props = {
  event: AtlasEvent;

  active?: boolean;

  onReplay?: () => void;
};

export default function EventCard({
  event,
  active = false,
  onReplay,
}: Props) {
  return (
    <aside
      className={`${styles.card} ${
        active ? styles.active : ""
      }`}
    >
      <span className={styles.label}>
        Archive Event
      </span>

      <h3>{event.name}</h3>

      <div className={styles.year}>
        {event.year}
      </div>

      <p>{event.summary}</p>

      <button
        type="button"
        className={styles.button}
        onClick={onReplay}
        aria-pressed={active}
      >
        Replay Event
      </button>
    </aside>
  );
}
