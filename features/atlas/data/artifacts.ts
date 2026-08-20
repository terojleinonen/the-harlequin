export type AtlasArtifact = {
  id: string;
  name: string;
  type: "ticket" | "photo" | "note" | "evidence" | "object";
  x: number;
  y: number;
  note: string;
  location?: string;
  event?: string;
  themes?: string[];
};

export const artifacts: AtlasArtifact[] = [
  {
    id: "burned-ticket",
    name: "Burned Theater Ticket",
    type: "ticket",
    x: 55,
    y: 50,
    location: "grand-meridian",
    event: "night-of-ashes",
    note: "Recovered after the Night of Ashes. Owner unknown.",
    themes: ["performance", "memory"],
  },
  {
    id: "boardwalk-photo",
    name: "Boardwalk Photograph",
    type: "photo",
    x: 44,
    y: 72,
    location: "boardwalk",
    note: "Photograph discovered in Harbor Office archives.",
    themes: ["memory"],
  },
  {
    id: "surveyor-note",
    name: "Surveyor's Note",
    type: "note",
    x: 31,
    y: 25,
    location: "st-dismas-church",
    event: "room-17-revision",
    note: "Several maps disagree on the western boundary.",
    themes: ["truth", "denial"],
  },
  {
    id: "evidence-17",
    name: "Evidence Tag #17",
    type: "evidence",
    x: 77,
    y: 60,
    location: "shipyard-seven",
    note: "Filed during the 1954 investigation.",
    themes: ["power"],
  },
  {
    id: "burned-pocket-watch",
    name: "Burned Pocket Watch",
    type: "object",
    x: 53,
    y: 51,
    location: "grand-meridian",
    event: "night-of-ashes",
    note: "Stopped at 11:17. Recovered from the theater floor.",
    themes: ["memory"],
  },
  {
    id: "charred-theater-program",
    name: "Charred Theater Program",
    type: "object",
    x: 52,
    y: 52,
    location: "grand-meridian",
    event: "night-of-ashes",
    note: "Partially burned program from an unidentified performance.",
    themes: ["performance"],
  },
];