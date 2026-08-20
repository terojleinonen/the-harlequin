import type { AtlasLocation } from "../../types";
import { displayName } from "../utils/displayName";
import styles from "./AtlasMarkerTooltip.module.css";

type Props = {
  location: AtlasLocation;
};

export default function AtlasMarkerTooltip({ location }: Props) {
  return (
    <div className={styles.tooltip} role="tooltip">
      <span>{displayName(location.district)}</span>
      <strong>{location.name}</strong>
      <small>
        {location.type ?? displayName(location.kind)} · Landmark {location.importance}/5
      </small>
    </div>
  );
}
