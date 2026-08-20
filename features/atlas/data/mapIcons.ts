export type AtlasMapIcon = {
  id: string;

  icon: string;

  x: number;
  y: number;

  label: string;
};

export const mapIcons: AtlasMapIcon[] = [
  {
    id: "church",

    icon: "/icons/atlas/church.svg",

    x: 31,
    y: 23,

    label: "St. Dismas Church",
  },

  {
    id: "archive",

    icon: "/icons/atlas/archive.svg",

    x: 24,
    y: 32,

    label: "Historical Society",
  },

  {
    id: "theater",

    icon: "/icons/atlas/theater.svg",

    x: 52,
    y: 52,

    label: "Grand Meridian",
  },

  {
    id: "harbor",

    icon: "/icons/atlas/harbor.svg",

    x: 26,
    y: 69,

    label: "Harbor Office",
  },

  {
    id: "shipyard",

    icon: "/icons/atlas/shipyard.svg",

    x: 76,
    y: 61,

    label: "Shipyard Seven",
  },

  {
    id: "cemetery",

    icon: "/icons/atlas/cemetery.svg",

    x: 72,
    y: 18,

    label: "Cemetery Hill",
  },
];