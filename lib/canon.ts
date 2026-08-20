import seasonOne from "@/content/canon/season-one.json";
import type { PublicSeasonCanon, RevealAfter } from "@/features/canon/types";

export const seasonOneCanon = seasonOne as PublicSeasonCanon;

const revealOrder: RevealAfter[] = [
  "preseason", "s01e01", "s01e02", "s01e03", "s01e04",
  "s01e05", "s01e06", "s01e07", "s01e08", "postseason",
];

export function isRevealed(revealAfter: RevealAfter, through: RevealAfter) {
  return revealOrder.indexOf(revealAfter) <= revealOrder.indexOf(through);
}
