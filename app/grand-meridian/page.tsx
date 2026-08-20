import GrandMeridianModel from "@/features/grand-meridian/GrandMeridianModel";

export const metadata = {
  title: "Grand Meridian Spatial Archive",
  description: "Interactive structural reconstruction of the Grand Meridian Theater in Mercy Harbor.",
};

export default async function GrandMeridianPage({ searchParams }: {
  searchParams: Promise<{ episode?: string }>;
}) {
  const params = await searchParams;
  const episode = Math.min(8, Math.max(1, Number(params.episode) || 5));
  return <GrandMeridianModel initialEpisode={episode} />;
}
