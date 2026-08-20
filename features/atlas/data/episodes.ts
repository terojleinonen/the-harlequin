import { seasonOneCanon } from "@/lib/canon";

export type AtlasEpisode = {
  id: string;
  name: string;
  summary: string;
  season: number;
  episode: number;
  locations: string[];
  characters?: string[];
  events?: string[];
  themes?: string[];
};

const episodeGeography: Record<string, Omit<AtlasEpisode, "id" | "name" | "summary" | "season" | "episode">> = {
  s01e01: { locations: ["grand-meridian", "theater-square", "boardwalk"], characters: ["ethan-graves", "sarah-holt"], events: ["night-of-ashes"], themes: ["denial", "memory"] },
  s01e02: { locations: ["grand-meridian", "theater-square", "historical-society"], characters: ["evelyn-bishop", "elias-mercer"], themes: ["identity", "performance"] },
  s01e03: { locations: ["mirror-hall", "boardwalk", "historical-society"], characters: ["noah-bishop", "sarah-holt"], themes: ["identity", "truth"] },
  s01e04: { locations: ["grand-meridian", "mirror-hall", "boardwalk"], characters: ["ethan-graves", "evelyn-bishop"], events: ["night-of-ashes"], themes: ["memory", "denial"] },
  s01e05: { locations: ["grand-meridian", "mirror-hall", "historical-society"], characters: ["elias-mercer", "sarah-holt", "ethan-graves"], events: ["room-17-revision"], themes: ["truth", "denial"] },
  s01e06: { locations: ["boardwalk", "harbor-office", "customs-house", "historical-society"], characters: ["noah-bishop", "evelyn-bishop"], themes: ["memory", "performance"] },
  s01e07: { locations: ["grand-meridian", "theater-square", "boardwalk"], characters: ["ethan-graves", "sarah-holt", "evelyn-bishop", "elias-mercer"], themes: ["performance", "truth"] },
  s01e08: { locations: ["grand-meridian", "mirror-hall", "theater-square", "boardwalk"], characters: ["ethan-graves", "sarah-holt", "noah-bishop", "evelyn-bishop", "elias-mercer"], events: ["night-of-ashes"], themes: ["truth", "identity", "denial"] },
};

export const episodes: AtlasEpisode[] = seasonOneCanon.episodes.map((episode) => ({
  id: episode.id,
  name: episode.title,
  summary: episode.publicSummary,
  season: 1,
  episode: episode.number,
  ...episodeGeography[episode.id],
}));
