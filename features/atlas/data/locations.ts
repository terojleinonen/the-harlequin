import { AtlasLocation } from "../../types";

export const locations: AtlasLocation[] = [
  {
    id: "grand-meridian",
    name: "Grand Meridian Theater",
    district: "theater-district",
    established: 1924,
    type: "Theater",
    status: "Condemned",
    classification: "Cultural Landmark",

    x: 52,
    y: 51.3,

    description:
      "Built from 1924 and opened in 1927, the condemned theater remains Mercy Harbor's symbolic heart and the site of the 1987 Night of Ashes.",

    image: "/locations/grand-meridian-v2.jpeg",

    characters: ["sarah-holt", "elias-mercer"],

    events: ["night-of-ashes"],

    artifacts: [
      "burned-pocket-watch",
      "charred-theater-program",
    ],

    themes: [
      "performance",
      "memory",
      "identity",
    ],

    episodes: [
      "s01e01",
      "s01e04",
    ],

    archive: {
      documents: 12,
      photographs: 5,
      blueprints: 2,
      investigations: 1,
    },

    quote:
      "Every performance leaves something behind.",

    quoteSource:
      "Historical Society Collection",

    importance: 5,

    kind: "theater",
  },
  {
    id: "mirror-hall",
    name: "Mirror Hall",
    district: "theater-district",
    established: 1954,
    type: "Hidden Chamber",
    status: "Restricted",
    classification: "Unverified Location",

    x: 57,
    y: 61,

    description:
      "A hidden chamber whose purpose remains disputed.",

    image: "/locations/mirror-hall-v2.jpeg",

    themes: [
      "identity",
      "reflection",
    ],

    events: ["night-of-ashes"],

    archive: {
      documents: 3,
      photographs: 0,
      blueprints: 1,
      investigations: 7,
    },

    quote:
      "Every reflection tells a slightly different story.",

    quoteSource:
      "Recovered Blueprint Annotation",

    importance: 3,

    kind: "hidden",
  },

  {
    id: "theater-square",
    name: "Theater Square",
    district: "theater-district",
    established: 1927,
    type: "Public Square",
    status: "Active",
    classification: "Civic Space",

    x: 52,
    y: 53,

    description: "Public gathering place outside the Grand Meridian.",

    image: "/locations/theater-square-v1.jpeg",

    themes: ["performance"],
    importance: 2,
    kind: "public"
  },

  {
    id: "boardwalk",
    name: "Boardwalk",
    district: "waterfront",
    established: 1901,
    type: "Boardwalk",
    status: "Active",
    classification: "Public Waterfront",

    x: 50,
    y: 68,

    description:
      "The social spine of Mercy Harbor.",

    image: "/locations/boardwalk-v1.jpeg",

    themes: [
      "escape",
      "memory",
    ],

    importance: 3,

    kind: "waterfront",
  },

  {
    id: "harbor-office",
    name: "Harbor Office",
    district: "waterfront",
    established: 1901,
    type: "Municipal Office",
    status: "Active",
    classification: "Harbor Authority",


    x: 25.5,
    y: 69,

    description: "Administrative center overseeing harbor operations.",
    image: "/locations/harbor-office-v1.jpeg",
    importance: 1,
    kind: "government"
  },

  {
    id: "customs-house",
    name: "Customs House",
    district: "waterfront",
    established: 1898,
    type: "Customs Facility",
    status: "Preserved",
    classification: "Historic Building",

    x: 25,
    y: 68,

    description: "Historic customs facility near the docks.",
    image: "/locations/customs-house-v1.jpeg",
    importance: 2,
    kind: "government"
  },

  {
    id: "historical-society",
    name: "Historical Society",
    district: "old-town",
    established: 1894,
    type: "Archive",
    status: "Active",
    classification: "Records Institution",

    x: 24,
    y: 32,

    description:
      "Keeper of the town's surviving records.",

    image: "/locations/historical-society-v1.jpeg",

    themes: ["truth"],

    quote:
      "Records remember what people choose to forget.",

    quoteSource:
      "Municipal Archive",

    importance: 4,

    kind: "archive",
  },

  {
    id: "st-dismas-church",
    name: "St. Dismas Church",
    district: "old-town",
    established: 1894,
    type: "Church",
    status: "Active",
    classification: "Historic Religious Site",

    x: 31,
    y: 23,

    description:
      "One of Mercy Harbor's oldest surviving buildings.",

    image: "/locations/st-dismas-church-v1.jpeg",

    themes: [
      "faith",
      "truth",
    ],

    archive: {
      documents: 143,
      photographs: 28,
      blueprints: 6,
      investigations: 11,
    },

    quote:
      "Faith survives longer than certainty.",

    quoteSource:
      "Parish Ledger, 1908",

    importance: 4,

    kind: "church",
  },

  {
    id: "holt-residence",
    name: "Holt Residence",
    district: "old-town",
    established: 1912,
    type: "Private Residence",
    status: "Occupied",
    classification: "Residential Property",

    x: 12,
    y: 23,

    description: "Known residence connected to Sarah Holt.",

    image: "/locations/holt-residence-v1.jpeg",

    characters: ["sarah-holt"],
    importance: 4,
    kind: "residence"
  },

  {
    id: "shipyard-seven",
    name: "Shipyard No. 7",
    district: "harbor-industrial",
    established: 1931,
    type: "Shipyard",
    status: "Abandoned",
    classification: "Industrial Site",

    x: 76,
    y: 61,

    description:
      "A largely abandoned industrial facility.",

    image: "/locations/shipyard-seven-v1.jpeg",

    themes: ["power"],

    importance: 3,

    kind: "industrial",
  },

  {
    id: "ward-crane-works",
    name: "Ward Crane Works",
    district: "harbor-industrial",
    established: 1946,
    type: "Manufacturing Site",
    status: "Closed",
    classification: "Industrial Facility",

    x: 76,
    y: 50,

    description: "Former manufacturing site with an uncertain history.",
    image: "/locations/ward-crane-works-v1.jpeg",
    importance: 1,
    kind: "industrial"
  },

  {
    id: "mercy-harbor-cemetery",
    name: "Mercy Harbor Cemetery",
    district: "cemetery-hill",
    established: 1896,
    type: "Cemetery",
    status: "Active",
    classification: "Burial Ground",

    x: 72,
    y: 23,

    description: "Burial grounds overlooking the harbor.",

    image: "/locations/mercy-harbor-cemetery-v1.jpeg",

    themes: [
      "denial",
      "memory",
    ],

    quote: "The dead keep quieter records than the living.",

    quoteSource: "Groundkeeper's Journal",
    importance: 4,
    kind: "cemetery"
  },
];
