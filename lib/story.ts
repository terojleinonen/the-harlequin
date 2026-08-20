import seasonOne from "@/content/story/season-one.json";
import { seasonOneCanon } from "@/lib/canon";

export type StoryEpisode = {
  id: string;
  number: number;
  image: string;
  imageAlt: string;
  title: string;
  status: string;
  summary: string;
  themes: string[];
  mythology: string[];
  characters: string[];
  locations: string[];
};

export type StorySeason = {
  id: string;
  title: string;
  subtitle: string;
  logline: string;
  episodes: StoryEpisode[];
};

export function getSeason(): StorySeason {
  return {
    ...seasonOne,
    episodes: seasonOne.episodes.map((episode) => {
      const canon = seasonOneCanon.episodes.find(({ id }) => id === episode.id);

      return {
        ...episode,
        title: canon?.title ?? episode.title,
        summary: canon?.publicSummary ?? episode.summary,
      };
    }),
  };
}
