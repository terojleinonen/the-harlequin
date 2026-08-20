import type { Metadata } from "next";
import StoryAtlas from "@/features/story-atlas/components/StoryAtlas";
import { getSeason } from "@/lib/story";

export const metadata: Metadata = {
  title: "Season One Story Guide — The Cost of Truth",
  description:
    "Explore all eight chapters of The Harlequin: Season One, follow each episode across Mercy Harbor, and trace its characters, locations, and mythology.",
};

export default async function StoryPage({ searchParams }: {
  searchParams: Promise<{ episode?: string }>;
}) {
  const season = getSeason();
  const params = await searchParams;
  const episode = Math.min(8, Math.max(1, Number(params.episode) || 1));

  return <StoryAtlas season={season} initialEpisode={episode} />;
}
