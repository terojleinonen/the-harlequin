import { getAllRecords } from "@/lib/archive";
import type { ArchiveRecord } from "@/lib/archive-types";
import type { Metadata } from "next";
import ArchiveExplorer from "./ArchiveExplorer";

export const metadata: Metadata = {
  title: "Mercy Harbor Archive",
  description:
    "Search the people, places, documents, artifacts, and events preserved in the Mercy Harbor historical archive.",
};

export default function ArchivePage() {
  const records = getAllRecords() as ArchiveRecord[];

  return <ArchiveExplorer records={records} />;
}
