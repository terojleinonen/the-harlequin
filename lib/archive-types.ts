export type ArchiveType =
  | "character"
  | "location"
  | "event"
  | "artifact"
  | "document";

export type ArchiveRecord = {
  id: string;
  type: ArchiveType;
  name?: string;
  title?: string;
  status?: string;
  summary?: string;
  description?: string;
  image?: string;
  [key: string]: unknown;
};