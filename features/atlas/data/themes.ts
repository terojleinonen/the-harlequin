export type AtlasTheme = {
  id: string;
  name: string;
  description: string;
  districts?: string[];
  locations?: string[];
};

export const themes: AtlasTheme[] = [
  {
    id: "performance",
    name: "Performance",
    description:
      "The idea that people, institutions, and even the town itself perform versions of the truth.",
    districts: ["theater-district"],
    locations: ["grand-meridian", "theater-square"],
  },
  {
    id: "memory",
    name: "Memory",
    description:
      "The unstable record of what Mercy Harbor chooses to preserve, alter, or forget.",
    districts: ["waterfront", "cemetery-hill"],
    locations: ["boardwalk", "grand-meridian", "mercy-harbor-cemetery"],
  },
  {
    id: "identity",
    name: "Identity",
    description:
      "The question of who someone becomes when every witness remembers them differently.",
    districts: ["theater-district"],
    locations: ["mirror-hall", "grand-meridian"],
  },
  {
    id: "truth",
    name: "Truth",
    description:
      "Official records, disputed histories, and the fragile authority of documentation.",
    districts: ["old-town"],
    locations: ["historical-society", "st-dismas-church"],
  },
  {
    id: "denial",
    name: "Denial",
    description:
      "The town's instinct to bury contradictions until they become part of the landscape.",
    districts: ["cemetery-hill"],
    locations: ["mercy-harbor-cemetery"],
  },
  {
    id: "power",
    name: "Power",
    description:
      "Industrial, civic, and institutional forces shaping what Mercy Harbor allows to be known.",
    districts: ["harbor-industrial"],
    locations: ["shipyard-seven", "ward-crane-works"],
  },
  {
    id: "escape",
    name: "Escape",
    description:
      "The boardwalk fantasy of leisure, distraction, and temporary freedom.",
    districts: ["waterfront"],
    locations: ["boardwalk"],
  },
];