export type AtlasCharacter = {
  id: string;
  name: string;
  role: string;
  status: string;
  locations: string[];
  events?: string[];
  quote?: string;
};

export const characters: AtlasCharacter[] = [
  {
    id: "sarah-holt",
    name: "Sarah Holt",
    role: "Sheriff of Mercy Harbor",
    status: "Active",
    locations: ["historical-society", "holt-residence", "grand-meridian"],
    events: ["night-of-ashes"],
    quote: "Some records survive because someone wanted them found.",
  },
  {
    id: "elias-mercer",
    name: "Elias Mercer",
    role: "Grand Meridian Caretaker",
    status: "Unclear",
    locations: ["grand-meridian", "theater-square"],
    events: ["night-of-ashes"],
    quote: "The stage remembers its owners differently.",
  },
];
