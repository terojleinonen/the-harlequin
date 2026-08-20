import type { Metadata } from "next";
import { getRecord, getRecordTitle } from "@/lib/archive";
import type { ArchiveType } from "@/lib/archive-types";

export function getRecordMetadata(type: ArchiveType, id: string): Metadata {
  const record = getRecord(type, id);
  if (!record) return {};

  const title = getRecordTitle(record);
  const description = record.summary ?? record.description ?? `${title}, a record from the Mercy Harbor archive.`;

  return {
    title,
    description,
    openGraph: {
      title: `${title} — The Harlequin`,
      description,
      images: record.image ? [{ url: record.image, alt: `${title} archive record` }] : undefined,
    },
  };
}
