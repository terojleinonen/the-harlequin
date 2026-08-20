"use client";

import styles from "./AtlasLocationMarker.module.css";

import type { AtlasLocation } from "../../types";
import AtlasMarkerIcon from "./AtlasMarkerIcon";
import MarkerGlow from "./MarkerGlow";
import HeroLandmark from "./HeroLandmark";

type Props = {
  location: AtlasLocation;
  active?: boolean;
  highlighted?: boolean;
  dimmed?: boolean;
  onSelect: (location: AtlasLocation) => void;
  onHover?: (location: AtlasLocation | null) => void;
};

const markerSize = {
  1: 18,
  2: 22,
  3: 26,
  4: 34,
  5: 44,
} as const;

export default function AtlasLocationMarker({
  location,
  active = false,
  highlighted = false,
  dimmed = false,
  onSelect,
  onHover,
}: Props) {
  const size = markerSize[location.importance];

  return (
    <button
      type="button"
      className={[
        styles.marker,
        styles[`importance${location.importance}`],
        active ? styles.active : "",
        highlighted ? styles.highlighted : "",
        dimmed ? styles.dimmed : "",
      ].join(" ")}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(location);
      }}
      onMouseEnter={() => onHover?.(location)}
      onMouseLeave={() => onHover?.(null)}
      onFocus={() => onHover?.(location)}
      onBlur={() => onHover?.(null)}
      aria-label={location.name}
      aria-pressed={active}
    >
      {location.importance === 5 ? (
        <HeroLandmark location={location} />
      ) : (
        <>
          <MarkerGlow importance={location.importance} active={active} />

          <div className={styles.body}>
            <AtlasMarkerIcon
              kind={location.kind}
              size={Math.round(size * 0.55)}
            />
          </div>
        </>
      )}
    </button>
  );
}
