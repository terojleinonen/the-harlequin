import links from "@/content/universe/links.json";

export type UniverseLinks = {
  mythology?: string[];
  episodes?: string[];
  investigations?: string[];
};

export function getUniverseLinks(
  id: string
): UniverseLinks {
  return (
    (links as Record<
      string,
      UniverseLinks
    >)[id] ?? {}
  );
}