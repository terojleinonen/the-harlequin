"use client";

import styles from "./AtlasMap.module.css";
import { useState } from "react";
import { AtlasLayer, AtlasLocation } from "../../types";
import { locations } from "../data/locations";
import AtlasLocationMarker from "./AtlasLocationMarker";
import AtmosphereLayer from "./AtmosphereLayer";
import { artifacts } from "../data/artifacts";
import AtlasArtifactMarker from "./AtlasArtifactMarker";
import { mapIcons } from "../data/mapIcons";
import AtlasMapIcon from "./AtlasMapIcon";
import { rumors } from "../data/rumors";
import AtlasRumorNote from "./AtlasRumorNote";
import { atlasEvents } from "../data/events";
import AtlasConnectionLayer from "./AtlasConnectionLayer";
import SurveyLayer from "./SurveyLayer";
import type { AtlasConnection } from "../types/connections";
import AtlasMarkerTooltip from "./AtlasMarkerTooltip";
import AtlasEraLayer, { type AtlasEra } from "./AtlasEraLayer";
import StoryModeControl from "./StoryModeControl";
import { episodes } from "../data/episodes";
import AtlasCartographyLayer from "./AtlasCartographyLayer";

type Props = {
  selectedLocation?: AtlasLocation | null;
  selectedLayer?: AtlasLayer;
  replayEventId?: string | null;
  connections: AtlasConnection[];
  onSelect: (location?: AtlasLocation | null) => void;
  storyEpisodeId: string;
  onStoryEpisodeChange: (id: string) => void;
};

const MAP_WIDTH = 1600;
const MAP_HEIGHT = 1000;

function getCameraTransform(location?: AtlasLocation | null) {
  if (!location) {
    return {
      x: 0,
      y: 0,
      scale: 1,
    };
  }

  const targetX = (location.x / 100) * MAP_WIDTH;
  const targetY = (location.y / 100) * MAP_HEIGHT;

  return {
    x: MAP_WIDTH / 2 - targetX,
    y: MAP_HEIGHT / 2 - targetY,
    scale: location.importance >= 5 ? 1.22 : 1.15,
  };
}

export default function AtlasMap({
  selectedLocation,
  selectedLayer,
  replayEventId,
  connections,
  onSelect,
  storyEpisodeId,
  onStoryEpisodeChange,
}: Props) {
  const [hoveredLocation, setHoveredLocation] = useState<AtlasLocation | null>(
    null,
  );
  const [era, setEra] = useState<AtlasEra>("2026");
  const replayEvent = atlasEvents.find((event) => event.id === replayEventId);
  const activeReplayLocationIds = replayEvent?.locations ?? [];
  const camera = getCameraTransform(selectedLocation);
  const storyIndex = Math.max(0, episodes.findIndex(({ id }) => id === storyEpisodeId));
  const storyEpisode = episodes[storyIndex];
  const revealedStoryLocations = new Set(
    episodes.slice(0, storyIndex + 1).flatMap((episode) => episode.locations),
  );
  const currentStoryLocations = new Set(storyEpisode.locations);

  return (
    <section
      className={styles.map}
      onKeyDown={(event) => {
        if (event.key === "Escape") onSelect(null);
      }}
      aria-label="Interactive map of Mercy Harbor"
    >
      <div className={styles.eraControl} role="group" aria-label="Map year">
        <span className={styles.eraLabel}>Archive year</span>
        {(["1987", "2026"] as const).map((year) => (
          <button
            key={year}
            type="button"
            className={era === year ? styles.eraActive : ""}
            aria-pressed={era === year}
            onClick={() => setEra(year)}
          >
            {year}
          </button>
        ))}
        <small>{era === "1987" ? "Pre-fire reconstruction" : "Current survey"}</small>
      </div>
      <button
        type="button"
        className={styles.overview}
        onClick={(event) => {
          event.stopPropagation();
          onSelect(null);
        }}
        disabled={!selectedLocation}
      >
        <span aria-hidden="true">⌂</span> Overview
      </button>
      {selectedLayer === "story" && (
        <StoryModeControl
          episodes={episodes}
          activeId={storyEpisodeId}
          onChange={onStoryEpisodeChange}
        />
      )}
      <div
        className={styles.camera}
        style={{
          transform: `
            translate(-50%, -50%)
            translate(${camera.x}px, ${camera.y}px)
            scale(${camera.scale})
            `,
        }}
      >
        <AtmosphereLayer />
        <SurveyLayer />
        <svg
          className={styles.svg}
          viewBox="0 0 1600 1000"
          preserveAspectRatio="xMidYMid meet"
        >
          {/* Base Map */}

          <image
            href="/maps/mercy-harbor-districts.svg"
            x="0"
            y="0"
            width="1600"
            height="1000"
          />
          <AtlasCartographyLayer />
          <AtlasEraLayer era={era} />
          <AtlasConnectionLayer
            locations={locations}
            connections={connections}
          />

          {/* Archival Map Icons */}

          {selectedLayer !== "story" && mapIcons.map((icon) => (
            <AtlasMapIcon
              key={icon.id}
              icon={icon.icon}
              label={icon.label}
              x={(icon.x / 100) * 1600}
              y={(icon.y / 100) * 1000}
            />
          ))}

          {/* Artifact Discoveries */}

          {selectedLayer !== "story" && artifacts.map((artifact) => (
            <AtlasArtifactMarker
              key={artifact.id}
              artifact={artifact}
              x={(artifact.x / 100) * 1600}
              y={(artifact.y / 100) * 1000}
            />
          ))}

          {/* Rumor Layer */}

          {selectedLayer === "rumors" &&
            rumors.map((rumor) => (
              <AtlasRumorNote
                key={rumor.id}
                rumor={rumor}
                x={(rumor.x / 100) * 1600}
                y={(rumor.y / 100) * 1000}
              />
            ))}

        </svg>
        {locations.map((location) => (
          <div
            key={location.id}
            className={styles.markerAnchor}
            style={{
              left: `${(location.x / 100) * MAP_WIDTH}px`,
              top: `${(location.y / 100) * MAP_HEIGHT}px`,
            }}
          >
            <AtlasLocationMarker
              location={location}
              active={selectedLocation?.id === location.id}
              highlighted={
                (selectedLayer === "story" && currentStoryLocations.has(location.id)) ||
                activeReplayLocationIds.includes(location.id) ||
                connections.some(
                  (connection) => connection.to === location.id,
                )
              }
              dimmed={selectedLayer === "story" && !revealedStoryLocations.has(location.id)}
              onSelect={onSelect}
              onHover={setHoveredLocation}
            />
          </div>
        ))}
        {hoveredLocation && selectedLocation?.id !== hoveredLocation.id && (
          <div
            className={styles.tooltipAnchor}
            style={{
              left: `${(hoveredLocation.x / 100) * MAP_WIDTH}px`,
              top: `${(hoveredLocation.y / 100) * MAP_HEIGHT}px`,
            }}
          >
            <AtlasMarkerTooltip location={hoveredLocation} />
          </div>
        )}
      </div>
    </section>
  );
}
