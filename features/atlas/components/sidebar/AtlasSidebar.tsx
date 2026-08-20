"use client";

import styles from "./AtlasSidebar.module.css";
import type { AtlasLayer, AtlasLocation } from "../../../types";
import SidebarHero from "./SidebarHero";
import KeyInformationCard from "./KeyInformationCard";
import { displayName } from "../../utils/displayName";
import ActionCard from "./ActionCard";
import RelatedContentCard from "./RelatedContentCard";
import QuoteCard from "./QuoteCard";
import Link from "next/link";

type Props = {
  location?: AtlasLocation | null;
  selectedLayer: AtlasLayer;
  onLayerChange: (layer: AtlasLayer) => void;
  storyEpisodeId: string;
};

export default function AtlasSidebar({
  location,
  selectedLayer,
  onLayerChange,
  storyEpisodeId,
}: Props) {
  const storyEpisode = Number(storyEpisodeId.slice(-2)) || 1;
  return (
    <aside className={styles.sidebar}>
      <div className={styles.header}>
        <span className={styles.kicker}>Mercy Harbor Atlas</span>

        <h1>Town Atlas</h1>

        <p>
          Explore districts, locations, characters, investigations, mythology,
          and story connections throughout Mercy Harbor.
        </p>

        <div className={styles.layers}>
          <LayerButton
            active={selectedLayer === "town"}
            onClick={() => onLayerChange("town")}
          >
            Town
          </LayerButton>

          <LayerButton
            active={selectedLayer === "investigation"}
            onClick={() => onLayerChange("investigation")}
          >
            Investigation
          </LayerButton>

          <LayerButton
            active={selectedLayer === "mythology"}
            onClick={() => onLayerChange("mythology")}
          >
            Mythology
          </LayerButton>

          <LayerButton
            active={selectedLayer === "story"}
            onClick={() => onLayerChange("story")}
          >
            Story
          </LayerButton>
        </div>
      </div>

      {location ? (
        <>
          <SidebarHero location={location} />
          <KeyInformationCard
            items={[
              {
                icon: "calendar",
                label: "Established",
                value: location.established,
              },
              {
                icon: "district",
                label: "District",
                value: displayName(location.district),
              },
              {
                icon: "building",
                label: "Type",
                value: location.type,
              },
              {
                icon: "classification",
                label: "Classification",
                value: location.classification,
              },
              {
                icon: "status",
                label: "Status",
                value: location.status,
              },
            ]}
          />
          {location.archive && (
            <ActionCard
              title={location.name}
              archive={location.archive}
              onOpen={() => {
                console.log("Open dossier");
              }}
            />
          )}
          {location.id === "grand-meridian" && (
            <Link className={styles.spatialLink} href={`/grand-meridian?episode=${storyEpisode}`}>
              <span>Spatial archive · GM–01 · Through EP {storyEpisode}</span>
              Open 3D structural reconstruction →
            </Link>
          )}
          <RelatedContentCard
            sections={[
              {
                id: "characters",
                title: "Characters",
                icon: "character",
                items: location.characters,
              },
              {
                id: "events",
                title: "Events",
                icon: "event",
                items: location.events,
              },
              {
                id: "artifacts",
                title: "Artifacts",
                icon: "artifact",
                items: location.artifacts,
              },
              {
                id: "themes",
                title: "Themes",
                icon: "theme",
                items: location.themes,
              },
              {
                id: "episodes",
                title: "Episodes",
                icon: "episode",
                items: location.episodes,
              },
            ]}
          />
          <QuoteCard quote={location.quote} source={location.quoteSource} />
        </>
      ) : (
        <div className={styles.empty}>
          <span className={styles.label}>Select a Location</span>
          <p>Click any marker on the map to inspect Mercy Harbor.</p>
        </div>
      )}
    </aside>
  );
}

function LayerButton({
  active,
  children,
  onClick,
}: {
  active: boolean;
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      className={`${styles.layer} ${active ? styles.activeLayer : ""}`}
      onClick={onClick}
      aria-pressed={active}
    >
      {children}
    </button>
  );
}
