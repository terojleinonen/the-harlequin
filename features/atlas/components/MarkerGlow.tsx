"use client";

import styles from "./MarkerGlow.module.css";

type Props = {
  importance: 1 | 2 | 3 | 4 | 5;
  active: boolean;
};

export default function MarkerGlow({
  importance,
  active,
}: Props) {
  return (
    <span
      className={[
        styles.glow,
        styles[`importance${importance}`],
        active ? styles.active : "",
      ].join(" ")}
    />
  );
}