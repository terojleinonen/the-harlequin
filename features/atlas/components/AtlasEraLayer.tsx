import styles from "./AtlasEraLayer.module.css";

export type AtlasEra = "1987" | "2026";

export default function AtlasEraLayer({ era }: { era: AtlasEra }) {
  return (
    <g className={styles.layer} aria-hidden="true">
      {era === "1987" ? (
        <g className={styles.past}>
          <rect width="1600" height="1000" className={styles.pastWash} />

          {/* Grand Meridian before the fire: lit marquee and approach. */}
          <ellipse cx="817" cy="514" rx="176" ry="132" className={styles.theaterGlow} />
          <path d="M779 462h76l30 38-17 92-105-4-16-81z" className={styles.openTheater} />
          <path d="M817 590v82" className={styles.marqueeBeam} />
          <text x="817" y="445" textAnchor="middle" className={styles.performanceLabel}>
            FINAL PERFORMANCE · 14 OCT 1987
          </text>

          {/* Street lights and storefronts that disappeared after the fire. */}
          <g className={styles.streetLights}>
            {[690, 742, 894, 946].map((x) => (
              <g key={x}>
                <circle cx={x} cy="610" r="5" />
                <circle cx={x} cy="610" r="20" className={styles.lampHalo} />
              </g>
            ))}
          </g>
          <g className={styles.lostBuildings}>
            <path d="M1010 592l58 15-12 49-58-15z" />
            <path d="M1081 608l54 18-14 46-55-17z" />
            <path d="M553 665l69-13 9 43-68 14z" />
          </g>

          {/* Contemporary emergency record, not a literal navigation route. */}
          <path d="M817 514C744 566 657 607 548 646 428 689 318 710 202 714" className={styles.evacuationRoute} />
          <text x="235" y="699" className={styles.archiveNote}>WITNESS EVACUATION ROUTE</text>
          <path d="M886 515c58 12 107 36 143 77" className={styles.responseRoute} />
          <text x="1019" y="613" className={styles.archiveNote}>ENGINE 4</text>
        </g>
      ) : (
        <g className={styles.present}>
          {/* Current exclusion perimeter and redevelopment survey. */}
          <path d="M727 450l143-20 64 72-37 124-157-13-42-111z" className={styles.condemnedZone} />
          <path d="M720 464l202 145M914 455L718 605" className={styles.hazardHatch} />
          <text x="817" y="438" textAnchor="middle" className={styles.condemnedLabel}>CONDEMNED · MHFD EXCLUSION</text>

          <g className={styles.surveyParcels}>
            <path d="M951 576l112 26-22 83-109-27z" />
            <path d="M1068 594l98 34-29 81-94-31z" />
          </g>
          <text x="1050" y="718" className={styles.archiveNote}>VALE REDEVELOPMENT PARCELS</text>

          <g className={styles.cameraMarks}>
            <circle cx="706" cy="566" r="11"/><path d="M696 566h20M706 556v20" />
            <circle cx="930" cy="537" r="11"/><path d="M920 537h20M930 527v20" />
          </g>
        </g>
      )}
    </g>
  );
}
