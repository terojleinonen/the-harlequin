import { ArchiveRecord } from "./archive-types";

export function getRecordTitle(
  record: ArchiveRecord
): string {
  return String(
    record.name ??
    record.title ??
    record.id ??
    ""
  );
}

export function getRecordHref(
  record: ArchiveRecord
): string {
  const folder =
    record.type === "character"
      ? "characters"
      : `${record.type}s`;

  return `/${folder}/${record.id}`;
}