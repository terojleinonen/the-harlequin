"use client";

import { useState } from "react";
import styles from "./AtlasPage.module.css";
import AtlasMap from "./AtlasMap";
import AtlasSidebar from "./sidebar/AtlasSidebar";
import { AtlasLayer } from "../../types";
import { AtlasLocation } from "../../types";
import EventCard from "./EventCard";
import { atlasEvents } from "../data/events";
import { getConnections } from "../utils/getConnections";
import { locations } from "../data/locations";

type Props = {
  initialLayer?: AtlasLayer;
  initialEpisode?: number;
  initialLocationId?: string;
};

export default function AtlasPage({ initialLayer = "town", initialEpisode = 1, initialLocationId }: Props) {
  const [selectedLayer, setSelectedLayer] = useState<AtlasLayer>(initialLayer);
  const [selectedLocation, setSelectedLocation] =
    useState<AtlasLocation | null>(
      locations.find(({ id }) => id === initialLocationId) ?? null,
    );
  const [replayEventId, setReplayEventId] = useState<string | null>(null);
  const [storyEpisodeId, setStoryEpisodeId] = useState(
    `s01e${String(initialEpisode).padStart(2, "0")}`,
  );
  const featuredEvent = atlasEvents.find(
    (event) => event.id === "night-of-ashes",
  );
  const connections = getConnections(selectedLocation, locations);

  return (
    <main className={styles.page}>
      <section className={styles.workspace}>
        <aside className={styles.sidebar}>
          <AtlasSidebar
            location={selectedLocation}
            selectedLayer={selectedLayer}
            onLayerChange={setSelectedLayer}
            storyEpisodeId={storyEpisodeId}
          />
        </aside>

        <section className={styles.mapArea}>
          {featuredEvent && selectedLayer !== "story" && (
            <EventCard
              event={featuredEvent}
              active={replayEventId === featuredEvent.id}
              onReplay={() => setReplayEventId(featuredEvent.id)}
            />
          )}
          <AtlasMap
            selectedLocation={selectedLocation}
            selectedLayer={selectedLayer}
            replayEventId={replayEventId}
            connections={connections}
            onSelect={(location) => setSelectedLocation(location ?? null)}
            storyEpisodeId={storyEpisodeId}
            onStoryEpisodeChange={(id) => {
              setStoryEpisodeId(id);
              setSelectedLocation(null);
              setReplayEventId(null);
            }}
          />
        </section>
      </section>
    </main>
  );
}
