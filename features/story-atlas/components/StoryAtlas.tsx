"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { StoryEpisode, StorySeason } from "@/lib/story";
import styles from "../styles/StoryAtlas.module.css";

const STORY_PROGRESS_KEY = "harlequin-story-atlas-v1";
const ACTS = [
  { end: 2, label: "Act I · The Return" },
  { end: 5, label: "Act II · The Record Splits" },
  { end: 8, label: "Act III · The Performance" },
];

function displayName(value: string) {
  return value.split("-").map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
}

function actForEpisode(number: number) {
  return ACTS.find(({ end }) => number <= end)?.label ?? ACTS.at(-1)?.label;
}

export default function StoryAtlas({ season, initialEpisode = 1 }: { season: StorySeason; initialEpisode?: number }) {
  const initialId = season.episodes.find(({ number }) => number === initialEpisode)?.id ?? season.episodes[0]?.id;
  const [activeId, setActiveId] = useState(initialId);
  const [visitedIds, setVisitedIds] = useState<string[]>(initialId ? [initialId] : []);
  const activeIndex = Math.max(0, season.episodes.findIndex((episode) => episode.id === activeId));
  const activeEpisode = season.episodes[activeIndex] ?? season.episodes[0];
  const previousEpisode = season.episodes[activeIndex - 1];
  const nextEpisode = season.episodes[activeIndex + 1];
  const visited = useMemo(() => new Set(visitedIds), [visitedIds]);

  useEffect(() => {
    if (!initialId) return;
    try {
      const stored = window.localStorage.getItem(STORY_PROGRESS_KEY);
      const parsed: unknown = stored ? JSON.parse(stored) : [];
      const validIds = Array.isArray(parsed)
        ? parsed.filter((id): id is string => typeof id === "string" && season.episodes.some((episode) => episode.id === id))
        : [];
      const merged = Array.from(new Set([...validIds, initialId]));
      setVisitedIds(merged);
      window.localStorage.setItem(STORY_PROGRESS_KEY, JSON.stringify(merged));
    } catch {
      // The guide remains fully usable when browser storage is unavailable.
    }
  }, [initialId, season.episodes]);

  useEffect(() => {
    function handlePopState() {
      const episodeNumber = Number(new URL(window.location.href).searchParams.get("episode"));
      const episode = season.episodes.find(({ number }) => number === episodeNumber) ?? season.episodes[0];
      if (episode) setActiveId(episode.id);
    }
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [season.episodes]);

  if (!activeEpisode) return null;

  function selectEpisode(episode: StoryEpisode) {
    setActiveId(episode.id);
    setVisitedIds((current) => {
      const next = Array.from(new Set([...current, episode.id]));
      try {
        window.localStorage.setItem(STORY_PROGRESS_KEY, JSON.stringify(next));
      } catch {
        // Persistence is an enhancement, not a requirement.
      }
      return next;
    });
    window.history.pushState(null, "", `/story?episode=${episode.number}`);
  }

  const primaryLocation = activeEpisode.locations[0] ?? "grand-meridian";
  const progress = Math.round((visited.size / season.episodes.length) * 100);

  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>The Harlequin · An Anthology Series</p>
          <h1><span>Season One</span>{season.subtitle}</h1>
          <p className={styles.logline}>{season.logline}</p>
          <dl className={styles.seasonFacts}>
            <div><dt>Setting</dt><dd>Mercy Harbor, New England</dd></div>
            <div><dt>Season</dt><dd>8 episodes</dd></div>
            <div><dt>Case year</dt><dd>2026</dd></div>
          </dl>
        </div>

        <aside className={styles.progressCard} aria-labelledby="story-progress-title">
          <p>Personal story trail</p>
          <div className={styles.progressHeading}>
            <h2 id="story-progress-title">Season explored</h2>
            <strong>{visited.size} / {season.episodes.length}</strong>
          </div>
          <div className={styles.progressTrack} role="progressbar" aria-label="Episodes explored"
            aria-valuemin={0} aria-valuemax={season.episodes.length} aria-valuenow={visited.size}>
            <span style={{ width: `${progress}%` }} />
          </div>
          <small>Select an episode to add it to your trail. Progress stays on this device.</small>
        </aside>
      </header>

      <section className={styles.guide} aria-labelledby="episode-guide-title">
        <div className={styles.sectionHeading}>
          <div><p>Season guide</p><h2 id="episode-guide-title">Follow the investigation</h2></div>
          <span>{actForEpisode(activeEpisode.number)}</span>
        </div>

        <nav className={styles.episodeRail} aria-label={`${season.title} episodes`}>
          {season.episodes.map((episode) => {
            const isActive = activeId === episode.id;
            const isVisited = visited.has(episode.id);
            return (
              <button key={episode.id} type="button"
                className={`${styles.episodeButton} ${isActive ? styles.active : ""}`}
                onClick={() => selectEpisode(episode)} aria-pressed={isActive} aria-controls="active-episode">
                <span className={styles.episodeNumber}>{String(episode.number).padStart(2, "0")}</span>
                <span className={styles.episodeLabel}>
                  <small>{actForEpisode(episode.number)}</small><strong>{episode.title}</strong>
                </span>
                <span className={styles.visitedMark} aria-hidden="true">{isVisited ? "●" : "○"}</span>
                <span className={styles.srOnly}>{isVisited ? "Explored" : "Not yet explored"}</span>
              </button>
            );
          })}
        </nav>

        <p className={styles.liveStatus} aria-live="polite">
          Episode {activeEpisode.number} selected: {activeEpisode.title}.
        </p>

        <article className={styles.episodeFeature} id="active-episode" aria-labelledby="active-episode-title">
          <div className={styles.episodeVisual}>
            <Image key={activeEpisode.image} src={activeEpisode.image} alt={activeEpisode.imageAlt}
              fill sizes="(max-width: 900px) 100vw, 58vw" loading="eager" />
            <div className={styles.visualShade} />
            <p>Episode {String(activeEpisode.number).padStart(2, "0")} · {actForEpisode(activeEpisode.number)}</p>
          </div>

          <div className={styles.episodeCopy}>
            <p className={styles.episodeKicker}>Episode guide · No major spoilers</p>
            <h2 id="active-episode-title">{activeEpisode.title}</h2>
            <p className={styles.summary}>{activeEpisode.summary}</p>
            <div className={styles.themes} aria-label="Episode themes">
              {activeEpisode.themes.map((theme) => <span key={theme}>{displayName(theme)}</span>)}
            </div>

            <section className={styles.trail} aria-labelledby="follow-trail-title">
              <div><p>Interactive layer</p><h3 id="follow-trail-title">Follow this episode&apos;s trail</h3></div>
              <Link className={styles.primaryAction}
                href={`/mercy-harbor?layer=story&episode=${activeEpisode.number}&location=${primaryLocation}`}>
                Trace it on the map <span aria-hidden="true">→</span>
              </Link>
              <Link href="/archive">Open the case archive <span aria-hidden="true">→</span></Link>
              {activeEpisode.locations.includes("grand-meridian") && (
                <Link href={`/grand-meridian?episode=${activeEpisode.number}`}>
                  Enter the 3D theater <span aria-hidden="true">→</span>
                </Link>
              )}
            </section>
          </div>
        </article>

        <div className={styles.storyIndex}>
          <section aria-labelledby="characters-title">
            <p>People in this chapter</p><h3 id="characters-title">Characters</h3>
            <ul>{activeEpisode.characters.map((id) => (
              <li key={id}><Link href={`/characters/${id}`}>{displayName(id)}</Link></li>
            ))}</ul>
          </section>
          <section aria-labelledby="locations-title">
            <p>Where the trail leads</p><h3 id="locations-title">Locations</h3>
            <ul>{activeEpisode.locations.map((id) => (
              <li key={id}><Link href={`/locations/${id}`}>{displayName(id)}</Link></li>
            ))}</ul>
          </section>
          <section aria-labelledby="mythology-title">
            <p>Rules beneath the story</p><h3 id="mythology-title">Mythology</h3>
            <ul>{activeEpisode.mythology.map((id) => <li key={id}>{displayName(id)}</li>)}</ul>
            <Link className={styles.indexLink} href="/mythology">Open Mythology Map →</Link>
          </section>
        </div>

        <nav className={styles.episodePager} aria-label="Previous and next episode">
          {previousEpisode ? (
            <button type="button" onClick={() => selectEpisode(previousEpisode)}>
              <span aria-hidden="true">←</span><small>Previous episode</small><strong>{previousEpisode.title}</strong>
            </button>
          ) : <span />}
          {nextEpisode && (
            <button type="button" onClick={() => selectEpisode(nextEpisode)}>
              <small>Next episode</small><strong>{nextEpisode.title}</strong><span aria-hidden="true">→</span>
            </button>
          )}
        </nav>
      </section>
    </main>
  );
}
