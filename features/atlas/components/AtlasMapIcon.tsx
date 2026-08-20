"use client";

type Props = {
  icon: string;
  label: string;

  x: number;
  y: number;
};

export default function AtlasMapIcon({
  icon,
  label,
  x,
  y,
}: Props) {
  return (
    <g
      transform={`translate(${x}, ${y})`}
      opacity={0.45}
      style={{
        pointerEvents: "none",
      }}
    >
      <image
        href={icon}
        x="-18"
        y="-18"
        width="36"
        height="36"
      />

      <text
        x="0"
        y="28"
        textAnchor="middle"
        fill="#d2c5a5"
        fontSize="11"
        letterSpacing="1"
      >
        {label}
      </text>
    </g>
  );
}