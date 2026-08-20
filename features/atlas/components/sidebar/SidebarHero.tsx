"use client";

import styles from "./SidebarHero.module.css";
import { AtlasLocation } from "../../../types";
import { displayName } from "../../utils/displayName";

type Props = {
  location: AtlasLocation;
};

export default function SidebarHero({
  location,
}: Props) {
  return (
    <section className={styles.hero}>
      {location.image && (
        <div className={styles.imageWrap}>
          <img
            src={location.image}
            alt={location.name}
          />
        </div>
      )}

      <div className={styles.content}>
        <span className={styles.label}>
          Location
        </span>

        <h2>{location.name}</h2>

        <p className={styles.district}>
          {displayName(location.district)}
        </p>

        <p className={styles.description}>
          {location.description}
        </p>
      </div>
    </section>
  );
}