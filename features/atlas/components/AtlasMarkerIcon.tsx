"use client";

import { AtlasLocation } from "../../types";

type Props = {
  kind: AtlasLocation["kind"];
  size?: number;
};

const icons = {
  theater: "/icons/map/theater.svg",
  archive: "/icons/map/archive.svg",
  church: "/icons/map/church.svg",
  industrial: "/icons/map/industrial.svg",

  // temporary fallbacks
  residence: "/icons/map/archive.svg",
  waterfront: "/icons/map/archive.svg",
  cemetery: "/icons/map/church.svg",
  government: "/icons/map/archive.svg",
  public: "/icons/map/archive.svg",
  hidden: "/icons/map/archive.svg",
};

export default function AtlasMarkerIcon({
  kind,
  size = 18,
}: Props) {
  return (
    <img
      src={icons[kind]}
      alt=""
      width={size}
      height={size}
      draggable={false}
    />
  );
}