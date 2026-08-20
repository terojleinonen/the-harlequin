export type RevealAfter =
  | "preseason"
  | "s01e01"
  | "s01e02"
  | "s01e03"
  | "s01e04"
  | "s01e05"
  | "s01e06"
  | "s01e07"
  | "s01e08"
  | "postseason";

export type CanonCertainty = "verified" | "contested" | "unknown";

export type CanonSource = {
  label: string;
  certainty: CanonCertainty;
  revealAfter: RevealAfter;
};

export type CanonEpisode = {
  id: Exclude<RevealAfter, "preseason" | "postseason">;
  number: number;
  title: string;
  publicSummary: string;
};

export type PublicSeasonCanon = {
  series: { title: string; setting: string; presentYear: number };
  chronology: Array<{
    id: string;
    year: number;
    date?: string;
    label: string;
    source: CanonSource;
  }>;
  episodes: CanonEpisode[];
  historicalManifestations: Array<{
    year: number;
    name: string;
    source: CanonSource;
  }>;
};
