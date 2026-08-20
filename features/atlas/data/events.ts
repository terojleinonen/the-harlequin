export type AtlasEvent = {
  id: string;
  name: string;
  year: number;
  summary: string;
  locations: string[];
  characters?: string[];
  artifacts?: string[];
  themes?: string[];
};

export const atlasEvents: AtlasEvent[] = [
  {
    id: "night-of-ashes",
    name: "Night of Ashes",
    year: 1987,
    summary:
      "A fire during an interrupted performance at the Grand Meridian reshaped Mercy Harbor on October 14, 1987.",
    locations: ["grand-meridian", "mirror-hall", "boardwalk"],
    characters: ["sarah-holt", "elias-mercer"],
    artifacts: ["burned-pocket-watch", "charred-theater-program"],
    themes: ["performance", "memory", "identity"],
  },
  {
    id: "room-17-revision",
    name: "Room 17 Revision",
    year: 1954,
    summary:
      "Blueprint revisions introduced unexplained references to a room missing from public plans.",
    locations: ["grand-meridian", "mirror-hall"],
    artifacts: ["surveyor-note"],
    themes: ["truth", "denial"],
  },
];
