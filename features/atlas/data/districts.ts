import { AtlasDistrict } from "../../types";

export const districts: AtlasDistrict[] = [
  {
    id: "waterfront",
    name: "Waterfront",
    description: "The historic harbor district where Mercy Harbor began. Docks, warehouses, customs offices, and old maritime routes dominate the shoreline.",
    theme: "Memory",
    color: "#4d7a9a",
    locations: [
      "customs-house",
      "harbor-office",
    ],
  },

  {
    id: "boardwalk",
    name: "Boardwalk",
    description: "The social heart of the town. Restaurants, shops, arcades, and gathering places line the waterfront promenade.",
    theme: "Escape",
    color: "#8b6a3d",
  },

  {
    id: "theater-district",
    name: "Theater District",
    description: "Home of the Grand Meridian Theater and many of the town's most important stories, traditions, and mysteries.",
    theme: "Performance",
    color: "#b08a3a",
    locations: [
      "grand-meridian",
      "mirror-hall",
      "theater-square",
    ],
  },

  {
    id: "old-town",
    name: "Old Town",
    description: "The oldest surviving district. Historic buildings, municipal archives, churches, and conflicting records are concentrated here.",
    theme: "Truth",
    color: "#7c8d74",
    locations: [
      "st-dismas-church",
      "historical-society",
      "holt-residence",
    ],
  },

  {
    id: "harbor-industrial",
    name: "Harbor Industrial",
    description: "Factories, shipyards, warehouses, and abandoned infrastructure define this district's character.",
    theme: "Power",
    color: "#7a5c52",
    locations: [
      "shipyard-seven",
      "ward-crane-works",
    ],
  },

  {
    id: "cemetery-hill",
    name: "Cemetery Hill",
    description: "Overlooking the harbor, this district contains the town cemetery and many unanswered questions.",
    theme: "Denial",
    color: "#6f667f",
  },
];