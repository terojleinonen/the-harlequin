import { AtlasLocation } from "@/features/types";
import { AtlasConnection } from "../types/connections";

export function getConnections(
  selected: AtlasLocation | null,
  locations: AtlasLocation[],
): AtlasConnection[] {
  if (!selected) return [];

  const connections: AtlasConnection[] = [];

  for (const other of locations) {
    if (other.id === selected.id) continue;

    addShared(
      selected.characters,
      other.characters,
      "character",
      selected.id,
      other.id,
      connections,
    );

    addShared(
      selected.events,
      other.events,
      "event",
      selected.id,
      other.id,
      connections,
    );

    addShared(
      selected.artifacts,
      other.artifacts,
      "artifact",
      selected.id,
      other.id,
      connections,
    );

    addShared(
      selected.themes,
      other.themes,
      "theme",
      selected.id,
      other.id,
      connections,
    );

    addShared(
      selected.episodes,
      other.episodes,
      "episode",
      selected.id,
      other.id,
      connections,
    );

    if (selected.district === other.district) {
      connections.push({
        from: selected.id,
        to: other.id,
        type: "district",
        strength: 1,
      });
    }
  }

  return connections;
}

function addShared(
  a: string[] | undefined,
  b: string[] | undefined,
  type: AtlasConnection["type"],
  from: string,
  to: string,
  output: AtlasConnection[],
) {
  if (!a || !b) return;

  const shared = a.filter((value) => b.includes(value));

  if (!shared.length) return;

  output.push({
    from,
    to,
    type,
    strength: shared.length,
  });
}