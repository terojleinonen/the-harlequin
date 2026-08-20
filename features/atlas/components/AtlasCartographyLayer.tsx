import styles from "./AtlasCartographyLayer.module.css";

const oldTownBlocks = Array.from({ length: 46 }, (_, index) => {
  const column = index % 8;
  const row = Math.floor(index / 8);
  return {
    x: 86 + column * 61 + (row % 2) * 12,
    y: 128 + row * 68 + (column % 3) * 7,
    width: 28 + (index % 4) * 6,
    height: 18 + (index % 3) * 5,
    angle: -8 + (index % 5) * 4,
  };
});

const hillHomes = Array.from({ length: 34 }, (_, index) => {
  const angle = (index / 34) * Math.PI * 2;
  const ring = 118 + (index % 4) * 31;
  return {
    x: 817 + Math.cos(angle) * ring,
    y: 514 + Math.sin(angle) * ring * 0.66,
    angle: (angle * 180) / Math.PI + 90,
  };
});

const forest = [
  [610, 162], [651, 184], [697, 150], [737, 191], [786, 153], [833, 198],
  [1396, 92], [1440, 123], [1490, 96], [1531, 146], [1469, 205],
  [55, 514], [92, 548], [126, 521], [61, 588], [112, 616],
  [954, 100], [998, 84], [1030, 126], [927, 144],
];

export default function AtlasCartographyLayer() {
  return (
    <g className={styles.layer} aria-hidden="true">
      <g className={styles.relief}>
        <path d="M449 576c97-213 289-330 508-275 132 33 230 135 289 282" />
        <path d="M493 580c91-177 253-269 436-225 111 27 196 110 248 229" />
        <path d="M1028 48c142 24 264 104 349 226 47 68 75 145 88 230" />
        <path d="M1084 78c111 28 205 94 270 190 36 54 59 113 72 180" />
      </g>

      <g className={styles.creeks}>
        <path d="M1512 13c-74 75-103 144-82 210 18 59-8 120-66 184" />
        <path d="M28 712c92-41 169-44 233-10 54 28 105 27 157-3" />
      </g>

      <g className={styles.marsh}>
        {Array.from({ length: 16 }, (_, index) => (
          <path key={index} d={`M${1000 + index * 31} ${778 + (index % 3) * 17}q14-28 28 0M${1012 + index * 31} ${790 + (index % 3) * 17}v-30`} />
        ))}
      </g>

      <g className={styles.forest}>
        {forest.map(([x, y], index) => (
          <g key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(${.82 + (index % 3) * .12})`}>
            <path d="M0-24l-18 29h12l-14 22h40L6 5h12z" />
            <path d="M0 27v13" />
          </g>
        ))}
      </g>

      <g className={styles.oldTownFabric}>
        {oldTownBlocks.map((block, index) => (
          <rect
            key={index}
            x={block.x}
            y={block.y}
            width={block.width}
            height={block.height}
            rx="2"
            transform={`rotate(${block.angle} ${block.x + block.width / 2} ${block.y + block.height / 2})`}
          />
        ))}
      </g>

      <g className={styles.hillFabric}>
        {hillHomes.map((home, index) => (
          <rect key={index} x={home.x - 14} y={home.y - 8} width="28" height="16" transform={`rotate(${home.angle} ${home.x} ${home.y})`} />
        ))}
      </g>

      <g className={styles.landmarks}>
        <g transform="translate(817 514)">
          <path className={styles.theaterShadow} d="M-72 38l91 42 78-46-91-42z" />
          <path className={styles.theaterWall} d="M-68-35l75 32v70l-75-34z" />
          <path className={styles.theaterSide} d="M7-3l70-36v69L7 67z" />
          <path className={styles.theaterRoof} d="M-68-35l69-39 76 35L7-3z" />
          <path className={styles.theaterTower} d="M-13-91l31-15 28 13v68L17-11l-30-14z" />
          <path className={styles.marquee} d="M-31 2l53 24 35-18-53-24z" />
        </g>
        <g transform="translate(496 203)" className={styles.church}>
          <path d="M-27 22h54v-50h-54zM-8-28h16v-34H-8z" />
          <path d="M0-75v24M-9-65H9" />
        </g>
        <g transform="translate(1165 214)" className={styles.cemeteryGate}>
          <path d="M-45 28v-47M45 28v-47M-54-19h108M-34 28v-31h68v31" />
        </g>
      </g>

      <g className={styles.harborDetail}>
        <path d="M248 824l54 13-20 18-55-13zM391 804l64 4-25 20-63-5zM586 783l67 10-26 19-66-10z" />
        <path d="M330 910q35-22 70 0q-35 13-70 0zM720 869q43-26 86 0q-43 16-86 0z" />
        <path className={styles.mast} d="M365 878v-49M365 839l32 25h-32M762 836v-61M762 786l39 31h-39" />
      </g>

      <g className={styles.mapFurniture}>
        <g transform="translate(1490 875)">
          <circle r="42" />
          <path d="M0-34l8 27-8 15-8-15zM0 34l-8-27 8-15 8 15z" />
          <text y="-50" textAnchor="middle">N</text>
        </g>
        <g transform="translate(75 915)">
          <path d="M0 0h180M0-7v14M90-7v14M180-7v14" />
          <text x="90" y="29" textAnchor="middle">0 · ½ · 1 MILE</text>
        </g>
      </g>
    </g>
  );
}
