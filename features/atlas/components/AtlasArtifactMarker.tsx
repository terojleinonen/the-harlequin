"use client";

import { AtlasArtifact } from "../data/artifacts";

type Props = {
  artifact: AtlasArtifact;

  x: number;
  y: number;
};

function getIcon(type: AtlasArtifact["type"]) {
  switch (type) {
    case "ticket":
      return "🎟";

    case "photo":
      return "📷";

    case "note":
      return "📜";

    case "evidence":
      return "🏷";

    default:
      return "•";
  }
}

export default function AtlasArtifactMarker({
  artifact,
  x,
  y,
}: Props) {
  return (
    <g
      transform={`translate(${x}, ${y})`}
      style={{
        cursor: "pointer",
      }}
    >
      <text
        x="0"
        y="0"
        textAnchor="middle"
        fontSize="18"
      >
        {getIcon(artifact.type)}
      </text>
    </g>
  );
}