"use client";

import { AtlasRumor } from "../data/rumors";

type Props = {
  rumor: AtlasRumor;

  x: number;
  y: number;
};

export default function AtlasRumorNote({
  rumor,
  x,
  y,
}: Props) {
  return (
    <g
      transform={`translate(${x}, ${y})`}
      opacity={0.92}
    >
      <rect
        x="-110"
        y="-50"
        width="220"
        height="100"
        fill="#e8ddbc"
        stroke="#000"
      />

      <text
        x="-95"
        y="-25"
        fontSize="10"
        fill="#444"
      >
        {rumor.source}
      </text>

      <text
        x="-95"
        y="0"
        fontSize="13"
        fontWeight="bold"
        fill="#111"
      >
        {rumor.name}
      </text>

      <text
        x="-95"
        y="22"
        fontSize="11"
        fill="#222"
      >
        {rumor.text.slice(0, 45)}
      </text>
    </g>
  );
}
