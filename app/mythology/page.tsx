import MythologyMap from "@/features/mythology-map/components/MythologyMap";
import { getMythologyMap } from "@/lib/mythology";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mythology Map",
  description: "Explore the people, places, artifacts, events and themes connected to the mythology of The Harlequin: Season One.",
};

export default function MythologyPage() {
  const map = getMythologyMap();

  return <MythologyMap map={map} />;
}
