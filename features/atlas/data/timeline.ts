import { AtlasTimelineEvent } from "../../types";

export const timeline: AtlasTimelineEvent[] = [
  {
    id: "founding-dispute",

    year: 1894,

    name: "Original Founding Records",

    description:
      "The earliest surviving documents reference Mercy Harbor, though later records dispute the town's official founding date.",

    relatedLocations: [
      "historical-society",
      "st-dismas-church",
    ],
  },

  {
    id: "official-incorporation",

    year: 1901,

    name: "Official Incorporation",

    description:
      "Municipal records identify 1901 as the official founding year despite evidence suggesting earlier settlement.",

    relatedLocations: [
      "historical-society",
      "harbor-office",
    ],
  },

  {
    id: "grand-meridian-construction",

    year: 1924,

    name: "Grand Meridian Construction Begins",

    description:
      "Construction begins on the Grand Meridian Theater. It opens in 1927 and becomes Mercy Harbor's cultural center.",

    relatedLocations: [
      "grand-meridian",
      "theater-square",
    ],
  },

  {
    id: "room-17-revision",

    year: 1954,

    name: "Architectural Revision",

    description:
      "Blueprint revisions introduce unexplained inconsistencies, including references to Room 17.",

    relatedLocations: [
      "grand-meridian",
      "mirror-hall",
    ],
  },

  {
    id: "industrial-decline",

    year: 1987,

    name: "Industrial Collapse",

    description:
      "Several major industrial facilities close, changing the economic identity of Mercy Harbor.",

    relatedLocations: [
      "shipyard-seven",
      "ward-crane-works",
    ],
  },

  {
    id: "night-of-ashes",

    year: 1987,

    name: "Night of Ashes",

    description:
      "On October 14, a fire and interrupted performance at the Grand Meridian become the town's defining suppressed event.",

    relatedLocations: [
      "grand-meridian",
      "mirror-hall",
      "boardwalk",
    ],
  },

  {
    id: "present-day",

    year: 2026,

    name: "Current Investigations",

    description:
      "The archive continues to collect records while new connections emerge between old mysteries.",

    relatedLocations: [
      "historical-society",
      "grand-meridian",
      "boardwalk",
    ],
  },
];
