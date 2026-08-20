export type AtlasLayer =
  | "town"
  | "investigation"
  | "mythology"
  | "story"
  | "rumors";

export type AtlasLocation = {
  id: string;
  name: string;
  district: string;
  x: number;
  y: number;
  description: string;
  image?: string;
  archiveLink?: string;
  investigationLink?: string;
  mythologyLink?: string;
  storyLink?: string;
  characters?: string[];
  events?: string[];
  artifacts?: string[];
  organizations?: string[];
  themes?: string[];
  episodes?: string[];
  established?: number;
  type?: string;
  status?: string;
  classification?: string;
  archive?: {
    documents: number;
    photographs: number;
    blueprints: number;
    investigations: number;
  }
  quote?: string;
  quoteSource?: string;
  
  importance: 1 | 2 | 3 | 4 | 5;

  kind:
    | "theater"
    | "archive"
    | "church"
    | "residence"
    | "industrial"
    | "waterfront"
    | "cemetery"
    | "government"
    | "public"
    | "hidden";
};

export type AtlasDistrict = {
  id: string;
  name: string;
  description: string;
  theme?: string;
  color?: string;
  locations?: string[];
};

export type AtlasTimelineEvent = {
  id: string;
  year: number;
  name: string;
  description: string;
  relatedLocations?: string[];
  relatedCharacters?: string[];
  relatedEvents?: string[];
  relatedThemes?: string[];
};

export type AtlasViewState = {
  selectedLayer: AtlasLayer;
  selectedLocation?: string;
  selectedDistrict?: string;
  selectedYear?: number;
};