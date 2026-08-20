"use client";

import styles from "./HeroLandmark.module.css";
import AtlasMarkerIcon from "./AtlasMarkerIcon";
import { AtlasLocation } from "../../types";

type Props = {
  location: AtlasLocation;
};

export default function HeroLandmark({
  location,
}: Props) {
  return (
    <>
      <span className={styles.glow} />

      <div className={styles.body}>
        <AtlasMarkerIcon
          kind={location.kind}
          size={22}
        />
      </div>

      <div className={styles.label}>
        {location.name.replace(" Theater", "")}
      </div>
    </>
  );
}