import { characters } from "../data/characters";
import { atlasEvents } from "../data/events";
import { artifacts } from "../data/artifacts";
import { themes } from "../data/themes";
import { episodes } from "../data/episodes";
import { districts } from "../data/districts";

const registry = new Map<string, string>();

function register(items: { id: string; name?: string; title?: string }[]) {
  items.forEach((item) => {
    registry.set(item.id, item.name ?? item.title ?? item.id);
  });
}

register(characters);
register(atlasEvents);
register(artifacts);
register(themes);
register(episodes);
register(districts);

export function displayName(id?: string) {
  if (!id) return "";

  return registry.get(id) ?? prettify(id);
}

function prettify(value: string) {
  return value
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}