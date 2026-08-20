export type AtlasRumor = {
  id: string;

  x: number;
  y: number;

  name: string;

  source: string;

  text: string;

  year?: number;

  district?: string;

  location?: string;
};

export const rumors: AtlasRumor[] = [
  {
    id: "lights-under-boardwalk",

    x: 45,
    y: 74,

    location: "boardwalk",

    year: 1954,

    source: "Harbor Log",

    name: "Lights Beneath The Boards",

    text:
      "Several witnesses reported pale lights moving beneath the boardwalk after midnight.",
  },

  {
    id: "bell-at-midnight",

    x: 31,
    y: 23,

    location: "st-dismas-church",

    year: 1972,

    source: "Local Statement",

    name: "The Bell",

    text:
      "The church bell was reportedly heard despite the tower being closed for repairs.",
  },

  {
    id: "theater-shadows",

    x: 52,
    y: 52,

    location: "grand-meridian",

    year: 2026,

    source: "Anonymous Report",

    name: "After Closing",

    text:
      "Movement was observed inside the theater several hours after the building had been locked.",
  },

  {
    id: "missing-surveyor",

    x: 73,
    y: 18,

    location: "cemetery-hill",

    year: 1934,

    source: "Survey Office",

    name: "Boundary Revision",

    text:
      "Records suggest a surveyor disappeared while documenting Cemetery Hill boundaries.",
  },
];
