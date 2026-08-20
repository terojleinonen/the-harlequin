"use client";

import styles from "./SurveyLayer.module.css";

export default function SurveyLayer() {
  return (
    <>
      <svg
        className={styles.layer}
        viewBox="0 0 1600 1000"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
      >
        {/* Compass rose */}
      <g className={styles.compass} transform="translate(110 780) rotate(-8 90 90) scale(1.15)">
        <circle cx="90" cy="90" r="70" className={styles.compassOuter} />
        <circle cx="90" cy="90" r="54" className={styles.compassInner} />

        <line x1="90" y1="18" x2="90" y2="162" className={styles.compassAxis} />
        <line x1="18" y1="90" x2="162" y2="90" className={styles.compassAxis} />

        <line x1="39" y1="39" x2="141" y2="141" className={styles.compassSecondary} />
        <line x1="141" y1="39" x2="39" y2="141" className={styles.compassSecondary} />

        <polygon points="90,16 98,48 90,42 82,48" className={styles.compassPointer} />
        <polygon points="90,164 98,132 90,138 82,132" className={styles.compassPointer} />
        <polygon points="164,90 132,82 138,90 132,98" className={styles.compassPointer} />
        <polygon points="16,90 48,82 42,90 48,98" className={styles.compassPointer} />

        <circle cx="90" cy="90" r="4" className={styles.compassCenter} />

        <text className={styles.compassText} x="90" y="10" textAnchor="middle">N</text>
        <text className={styles.compassText} x="90" y="178" textAnchor="middle">S</text>
        <text className={styles.compassText} x="172" y="95" textAnchor="middle">E</text>
        <text className={styles.compassText} x="8" y="95" textAnchor="middle">W</text>
      </g>
        {/* Survey grid */}
        <defs>
          <pattern
            id="surveyGrid"
            width="100"
            height="100"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M100 0H0V100"
              fill="none"
              stroke="rgba(210,195,160,.18)"
              strokeWidth="1"
            />
          </pattern>
        </defs>

        <rect
          width="1600"
          height="1000"
          fill="url(#surveyGrid)"
        />

        {/* Fold marks */}

        <line
          x1="533"
          y1="0"
          x2="533"
          y2="1000"
          className={styles.fold}
        />

        <line
          x1="1066"
          y1="0"
          x2="1066"
          y2="1000"
          className={styles.fold}
        />

        <line
          x1="0"
          y1="500"
          x2="1600"
          y2="500"
          className={styles.fold}
        />

        {/* Survey triangles */}

        <g className={styles.marker}>
          <polygon
            points="170,180 180,160 190,180"
          />

          <text
            x="198"
            y="180"
          >
            BM-12
          </text>
        </g>

        <g className={styles.marker}>
          <polygon
            points="1220,330 1230,310 1240,330"
          />

          <text
            x="1248"
            y="330"
          >
            BM-17
          </text>
        </g>

        <g className={styles.marker}>
          <polygon
            points="930,760 940,740 950,760"
          />

          <text
            x="958"
            y="760"
          >
            BM-08
          </text>
        </g>

        {/* Parcel numbers */}

        <text
          className={styles.number}
          x="250"
          y="250"
        >
          104
        </text>

        <text
          className={styles.number}
          x="710"
          y="170"
        >
          221
        </text>

        <text
          className={styles.number}
          x="1320"
          y="630"
        >
          037
        </text>

        <text
          className={styles.number}
          x="1100"
          y="840"
        >
          145
        </text>
      </svg>
    </>
  );
}