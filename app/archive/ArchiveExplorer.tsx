"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { ArchiveRecord, ArchiveType } from "@/lib/archive-types";
import { getRecordHref } from "@/lib/archive-utils";
import RecordCard from "@/components/RecordCard";
import { CASE_NOTES_STORAGE_KEY } from "@/lib/case-notes";
import CaseNotesDrawer, { caseDiscoveries, discoveryIsComplete } from "./CaseNotesDrawer";
import styles from "./ArchiveExplorer.module.css";

const filters: Array<"all" | ArchiveType> = ["all", "character", "location", "event", "artifact", "document"];

const revealEpisodes: Record<string, number> = {
  "costume-vault": 2,
  "costume-vault-inventory": 2,
  "costume-ledger": 2,
  "charred-mask": 2,
  "evelyn-bishop": 2,
  "grace-whitlock": 2,
  "mirror-hall": 3,
  "missing-photograph": 3,
  "missing-photograph-analysis": 3,
  "actor-reports": 4,
  "room-17": 5,
  "property-survey-room-17": 5,
  "false-witness-events": 6,
  "smiling-sailor-discovery": 6,
  "saint-judes-bulletin": 6,
};

const featuredByEpisode = [
  "sarah-holt",
  "costume-vault-inventory",
  "missing-photograph-analysis",
  "actor-reports",
  "property-survey-room-17",
  "smiling-sailor-discovery",
  "burned-theater-program",
  "night-of-ashes",
];

const storyRoutes: Array<{
  number: string;
  label: string;
  title: string;
  description: string;
  filter: ArchiveType;
  image: string;
  imagePosition?: string;
}> = [
  {
    number: "01",
    label: "Public collection",
    title: "The Map Room",
    description: "Read the town through districts, thresholds and places Mercy Harbor prefers not to name.",
    filter: "location",
    image: "/images/locations/saint-judes-hill-campaign-v1.webp",
  },
  {
    number: "02",
    label: "Oral histories",
    title: "People Who Remember",
    description: "Every witness protects a different version of the town — and of themselves.",
    filter: "character",
    image: "/images/characters/sarah-holt-campaign-v1.webp",
    imagePosition: "center 22%",
  },
  {
    number: "03",
    label: "Grand Meridian collection",
    title: "Records from the Stage",
    description: "Programs, reports and private paperwork from a theater that never truly went dark.",
    filter: "document",
    image: "/images/documents/burned-theater-program-v1.webp",
  },
  {
    number: "04",
    label: "Cross-referenced",
    title: "The Official Story",
    description: "Follow the events as recorded — then notice where the public account begins to split.",
    filter: "event",
    image: "/images/documents/fire-department-report-v1.webp",
  },
];

function revealEpisode(record: ArchiveRecord) {
  const explicit = typeof record.revealAfter === "string" ? record.revealAfter : "";
  const match = explicit.match(/^s01e(\d{2})$/);
  return match ? Number(match[1]) : revealEpisodes[record.id] ?? 1;
}

function titleOf(record: ArchiveRecord) {
  return record.name ?? record.title ?? record.id;
}

export default function ArchiveExplorer({ records }: { records: ArchiveRecord[] }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | ArchiveType>("all");
  const [throughEpisode, setThroughEpisode] = useState(1);
  const [pinnedIds, setPinnedIds] = useState<string[]>([]);
  const [notesOpen, setNotesOpen] = useState(false);
  const [notesReady, setNotesReady] = useState(false);
  const findingTrackerReady = useRef(false);
  const previousFindingCount = useRef(0);

  const unlockedRecords = useMemo(
    () => records.filter((record) => revealEpisode(record) <= throughEpisode),
    [records, throughEpisode],
  );
  const sealedCount = records.length - unlockedRecords.length;
  const progress = Math.round((unlockedRecords.length / records.length) * 100);
  const featured = records.find((record) => record.id === featuredByEpisode[throughEpisode - 1]) ?? unlockedRecords.find((record) => record.image);
  const featuredText = featured && typeof featured.truth === "string"
    ? featured.truth
    : featured?.summary ?? featured?.description ?? "The surviving record remains incomplete.";
  const completedFindingCount = caseDiscoveries.filter((discovery) => discoveryIsComplete(discovery, pinnedIds, throughEpisode)).length;

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(CASE_NOTES_STORAGE_KEY);
      const parsed: unknown = stored ? JSON.parse(stored) : [];
      if (Array.isArray(parsed)) {
        const validIds = new Set(records.map((record) => record.id));
        setPinnedIds(parsed.filter((id): id is string => typeof id === "string" && validIds.has(id)));
      }
    } catch {
      setPinnedIds([]);
    } finally {
      setNotesReady(true);
    }
  }, [records]);

  useEffect(() => {
    if (!notesReady) return;
    window.localStorage.setItem(CASE_NOTES_STORAGE_KEY, JSON.stringify(pinnedIds));
  }, [notesReady, pinnedIds]);

  useEffect(() => {
    if (!notesReady) return;
    if (!findingTrackerReady.current) {
      findingTrackerReady.current = true;
      previousFindingCount.current = completedFindingCount;
      return;
    }
    if (completedFindingCount > previousFindingCount.current) setNotesOpen(true);
    previousFindingCount.current = completedFindingCount;
  }, [completedFindingCount, notesReady]);

  const collectionCounts = useMemo(
    () => filters.slice(1).map((type) => ({
      type,
      count: unlockedRecords.filter((record) => record.type === type).length,
    })),
    [unlockedRecords],
  );

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return unlockedRecords.filter((record) => {
      const matchesType = filter === "all" || record.type === filter;
      const haystack = [titleOf(record), record.type, record.status, record.summary, record.description, record.mask, record.truth, record.district, record.symbol]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return matchesType && (!q || haystack.includes(q));
    });
  }, [unlockedRecords, query, filter]);

  function enterCollection(nextFilter: ArchiveType) {
    setFilter(nextFilter);
    setQuery("");
    requestAnimationFrame(() => document.getElementById("archive-catalogue")?.scrollIntoView({ block: "start" }));
  }

  function togglePinned(id: string) {
    setPinnedIds((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  }

  const closeNotes = useCallback(() => setNotesOpen(false), []);

  return (
    <main className={styles.page}>
      <section className={styles.hero} aria-labelledby="archive-title">
        <Image src="/gateway/archive-poster.jpeg" alt="The open doors of the Mercy Harbor Historical Society archive" fill priority sizes="100vw" className={styles.heroImage} />
        <div className={styles.heroShade} />
        <div className={styles.heroCopy}>
          <p>Mercy Harbor Historical Society · Est. 1891</p>
          <h1 id="archive-title">The town remembers.<br />The record disagrees.</h1>
          <div className={styles.intro}>Enter the public archive of Season One. Follow a collection, compare the surviving accounts and decide how much of Mercy Harbor you are ready to uncover.</div>
          <div className={styles.heroActions}>
            <a href="#collections">Begin the archive</a>
            <Link href="/story">Return to Season One</Link>
          </div>
        </div>
        <div className={styles.accessCard} aria-label="Season archive access">
          <div><span>Archive access</span><strong>{progress}%</strong></div>
          <div className={styles.progressTrack}><i style={{ width: `${progress}%` }} /></div>
          <p>{unlockedRecords.length} records available · {sealedCount} remain sealed</p>
        </div>
      </section>

      <section id="collections" className={styles.storySection} aria-labelledby="collection-title">
        <div className={styles.sectionHeading}>
          <div><p>Choose an entry point</p><h2 id="collection-title">Four ways into Mercy Harbor</h2></div>
          <span>The archive does not have a single beginning.</span>
        </div>
        <div className={styles.storyRoutes}>
          {storyRoutes.map((route) => (
            <button key={route.number} type="button" onClick={() => enterCollection(route.filter)} className={filter === route.filter ? styles.selectedRoute : ""} aria-pressed={filter === route.filter}>
              <Image src={route.image} alt="" fill sizes="(max-width: 800px) 100vw, 25vw" className={styles.routeImage} style={route.imagePosition ? { objectPosition: route.imagePosition } : undefined} />
              <span className={styles.routeShade} />
              <span className={styles.routeNumber}>{route.number}</span>
              <span className={styles.routeCopy}>
                <small>{route.label}</small><strong>{route.title}</strong><em>{route.description}</em><b>Explore collection →</b>
              </span>
            </button>
          ))}
        </div>
      </section>

      {featured && (
        <section className={styles.featured} aria-labelledby="featured-title">
          <div className={styles.featuredImage}>
            {featured.image && <Image src={featured.image} alt="" fill sizes="(max-width: 760px) 100vw, 50vw" className={featured.type === "character" ? styles.featuredCharacter : ""} />}
          </div>
          <div className={styles.featuredCopy}>
            <p>Featured discovery · Episode {throughEpisode}</p>
            <h2 id="featured-title">{titleOf(featured)}</h2>
            <blockquote>“{featuredText}”</blockquote>
            <Link href={getRecordHref(featured)}>Open this record <span>→</span></Link>
          </div>
        </section>
      )}

      <section id="archive-catalogue" className={styles.catalogue} aria-labelledby="catalogue-title">
        <div className={styles.sectionHeading}>
          <div><p>Research room</p><h2 id="catalogue-title">The complete catalogue</h2></div>
          <span>{visible.length} visible records / {records.length} total</span>
        </div>

        <div className={styles.storyKnowledge}>
          <label htmlFor="archive-episode">Story knowledge</label>
          <select id="archive-episode" value={throughEpisode} onChange={(event) => setThroughEpisode(Number(event.target.value))}>
            {Array.from({ length: 8 }, (_, index) => <option key={index + 1} value={index + 1}>Through Episode {index + 1}</option>)}
          </select>
          <div><span style={{ width: `${progress}%` }} /></div>
          <p>{sealedCount > 0 ? `${sealedCount} later records remain sealed.` : "The complete Season One archive is open."}</p>
        </div>

        <div className={styles.caseIntro}>
          <div>
            <p>Investigation layer</p>
            <h3>Build your own case file</h3>
            <span>Pin related records. Certain combinations expose contradictions in the official history.</span>
          </div>
          <button type="button" onClick={() => setNotesOpen(true)} aria-controls="case-notes-panel" aria-expanded={notesOpen}>
            Open Case Notes
            <strong>{pinnedIds.length.toString().padStart(2, "0")}</strong>
          </button>
        </div>

        <div className={styles.collections} aria-label="Archive collections">
          <button type="button" onClick={() => setFilter("all")} aria-pressed={filter === "all"}><span>all records</span><strong>{unlockedRecords.length}</strong></button>
          {collectionCounts.map(({ type, count }) => (
            <button key={type} type="button" onClick={() => setFilter(type)} aria-pressed={filter === type}><span>{type}</span><strong>{count}</strong></button>
          ))}
        </div>

        <div className={styles.controls}>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search names, places, symbols and evidence..." aria-label="Search archive" />
          <div className={styles.filters} aria-label="Filter archive records">
            {filters.map((item) => (
              <button type="button" key={item} onClick={() => setFilter(item)} className={filter === item ? styles.active : ""} aria-pressed={filter === item}>{item}</button>
            ))}
          </div>
        </div>

        <section className={styles.grid} aria-live="polite">
          {visible.map((record) => {
            const pinned = pinnedIds.includes(record.id);
            return (
              <div className={styles.recordSlot} key={`${record.type}-${record.id}`}>
                <RecordCard record={record} />
                <button type="button" className={styles.pinRecord} onClick={() => togglePinned(record.id)} aria-pressed={pinned}>
                  <span>{pinned ? "Pinned to Case Notes" : "Add to Case Notes"}</span>
                  <strong aria-hidden="true">{pinned ? "✓" : "+"}</strong>
                </button>
              </div>
            );
          })}
        </section>
        {visible.length === 0 && <p className={styles.empty}>No unlocked records match this search.</p>}
      </section>

      <button type="button" className={styles.notesToggle} onClick={() => setNotesOpen(true)} aria-controls="case-notes-panel" aria-expanded={notesOpen}>
        <span>Case Notes</span>
        <strong>{pinnedIds.length}</strong>
        {completedFindingCount > 0 && <em>{completedFindingCount} {completedFindingCount === 1 ? "finding" : "findings"}</em>}
      </button>

      <CaseNotesDrawer
        open={notesOpen}
        records={records}
        pinnedIds={pinnedIds}
        throughEpisode={throughEpisode}
        onClose={closeNotes}
        onRemove={(id) => setPinnedIds((current) => current.filter((item) => item !== id))}
      />
    </main>
  );
}
