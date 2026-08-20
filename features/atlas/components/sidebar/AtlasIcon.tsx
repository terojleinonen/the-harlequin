"use client";

import styles from "./AtlasIcon.module.css";

type Props = {
  name:
    | "calendar"
    | "district"
    | "building"
    | "classification"
    | "status"
    | "character"
    | "event"
    | "artifact"
    | "theme"
    | "episode";

  size?: number;

  className?: string;
};

export default function AtlasIcon({
  name,
  size = 20,
  className,
}: Props) {
  return (
    <img
      src={`/icons/sidebar/${name}.svg`}
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      className={`${styles.icon} ${className ?? ""}`}
    />
  );
}