"use client";

import { AtlasLocation } from "@/features/types";
import { AtlasConnection } from "../types/connections";
import styles from "./AtlasConnectionLayer.module.css";

type Props = {
  locations: AtlasLocation[];
  connections: AtlasConnection[];
};

const colors: Record<AtlasConnection["type"], string> = {
  character: "#d2b36a",
  event: "#b86b6b",
  artifact: "#7da6d6",
  theme: "#8d78c9",
  episode: "#5f9f74",
  district: "#5b6470",
};

export default function AtlasConnectionLayer({
  locations,
  connections,
}: Props) {
  const locationMap = new Map(
    locations.map((location) => [location.id, location]),
  );

  return (
    <g className={styles.layer}>
      {connections.map((connection, index) => {
        const from = locationMap.get(connection.from);
        const to = locationMap.get(connection.to);

        if (!from || !to) return null;

        return (
          <line
            key={`${connection.from}-${connection.to}-${connection.type}-${index}`}
            x1={(from.x / 100) * 1600}
            y1={(from.y / 100) * 1000}
            x2={(to.x / 100) * 1600}
            y2={(to.y / 100) * 1000}
            stroke={colors[connection.type]}
            strokeWidth={1 + connection.strength}
            className={styles.connection}
          />
        );
      })}
    </g>
  );
}