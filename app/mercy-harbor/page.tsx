import AtlasPage from "@/features/atlas/components/AtlasPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mercy Harbor Atlas",
  description:
    "Explore Mercy Harbor by district, landmark, episode, and active investigation on the interactive Season One atlas.",
};

export default async function MercyHarborPage({ searchParams }: {
  searchParams: Promise<{ layer?: string; episode?: string; location?: string }>;
}) {
  const params = await searchParams;
  const episode = Math.min(8, Math.max(1, Number(params.episode) || 1));

  return (
    <AtlasPage
      initialLayer={params.layer === "story" ? "story" : "town"}
      initialEpisode={episode}
      initialLocationId={params.location}
    />
  );
}
