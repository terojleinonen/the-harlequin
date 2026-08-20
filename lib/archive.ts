import fs from "fs";
import path from "path";

export type ArchiveType = "character" | "location" | "event" | "artifact" | "document";
export type ArchiveRecord = {
  id: string;
  type: ArchiveType;
  name?: string;
  title?: string;
  status?: string;
  summary?: string;
  description?: string;
  image?: string;
  mask?: string;
  truth?: string;
  date?: string;
  district?: string;
  symbol?: string;
  relatedCharacters?: string[];
  relatedLocations?: string[];
  relatedEvents?: string[];
  relatedArtifacts?: string[];
  mythologyNodes?: string[];
  episodes?: string[];
  investigations?: string[];
  [key: string]: unknown;
};

const CONTENT_ROOT = path.join(process.cwd(), "content");
const folders: Record<ArchiveType, string> = {
  character: "characters",
  location: "locations",
  event: "events",
  artifact: "artifacts",
  document: "documents",
};

function readFolder(type: ArchiveType): ArchiveRecord[] {
  const folder = path.join(CONTENT_ROOT, folders[type]);
  if (!fs.existsSync(folder)) return [];
  return fs.readdirSync(folder).filter((file) => file.endsWith(".json")).map((file) => {
    const fullPath = path.join(folder, file);
    return JSON.parse(fs.readFileSync(fullPath, "utf8")) as ArchiveRecord;
  });
}

export function getAllRecords(): ArchiveRecord[] {
  return [...readFolder("character"), ...readFolder("location"), ...readFolder("event"), ...readFolder("artifact"), ...readFolder("document")]
    .sort((a, b) => getRecordTitle(a).localeCompare(getRecordTitle(b)));
}

export function getRecordsByType(type: ArchiveType): ArchiveRecord[] {
  return readFolder(type).sort((a, b) => getRecordTitle(a).localeCompare(getRecordTitle(b)));
}

export function getRecord(type: ArchiveType, id: string): ArchiveRecord | null {
  return getRecordsByType(type).find((record) => record.id === id) ?? null;
}

export function findRecordById(id: string): ArchiveRecord | null {
  return getAllRecords().find((record) => record.id === id) ?? null;
}

export function getRecordTitle(record: ArchiveRecord): string {
  return String(record.name ?? record.title ?? record.id ?? "");
}

export function getRecordHref(record: ArchiveRecord): string {
  const folder = record.type === "character" ? "characters" : `${record.type}s`;
  return `/${folder}/${record.id}`;
}

export function getRelatedRecords(record: ArchiveRecord): ArchiveRecord[] {
  const ids = [
    ...(record.relatedCharacters ?? []),
    ...(record.relatedLocations ?? []),
    ...(record.relatedEvents ?? []),
    ...(record.relatedArtifacts ?? []),
  ];
  return ids.map((id) => findRecordById(id)).filter((item): item is ArchiveRecord => Boolean(item));
}
