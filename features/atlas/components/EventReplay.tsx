"use client";

import styles from "./EventReplay.module.css";

type Props = {
  active: boolean;

  title: string;

  year: number;
};

export default function EventReplay({
  active,
  title,
  year,
}: Props) {
  if (!active) return null;

  return (
    <div className={styles.replay}>
      <span>EVENT REPLAY</span>

      <h3>{title}</h3>

      <small>{year}</small>
    </div>
  );
}