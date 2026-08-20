export type ConnectionType =
  | "character"
  | "event"
  | "artifact"
  | "theme"
  | "episode"
  | "district";

export type AtlasConnection = {
  from: string;
  to: string;
  type: ConnectionType;
  strength: number;
};