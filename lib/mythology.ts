import map from "@/content/mythology/mythology-map.json";

export type MythologyNode = {
  id: string;
  title: string;
  type: string;
  summary: string;
  image?: string;
  themes?: string[];
  rule?: string;
  storyQuestions?: string[];
};

export type MythologyConnection = {
  from: string;
  to: string;
  label: string;
};

export type MythologyMapData = {
  center: MythologyNode;
  nodes: MythologyNode[];
  connections: MythologyConnection[];
};

export function getMythologyMap(): MythologyMapData {
  return map;
}