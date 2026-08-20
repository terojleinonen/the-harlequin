"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import { addCaseNoteId, readCaseNoteIds } from "@/lib/case-notes";
import type { MythologyMapData, MythologyNode } from "@/lib/mythology";

import styles from "../styles/MythologyMap.module.css";

const positions = [
  { x: 50, y: 14 },
  { x: 76, y: 28 },
  { x: 80, y: 62 },
  { x: 60, y: 82 },
  { x: 32, y: 82 },
  { x: 18, y: 62 },
  { x: 22, y: 28 },
  { x: 50, y: 90 },
];

const THEMES = [
  {
    id: "identity",
    title: "Identity",
    description: "The conflict between who people are and who they perform.",
  },
  {
    id: "performance",
    title: "Performance",
    description: "Roles become reality.",
  },
  {
    id: "truth",
    title: "Truth",
    description: "What remains after performance fails.",
  },
  {
    id: "memory",
    title: "Memory",
    description: "The past rewritten through belief.",
  },
  {
    id: "denial",
    title: "Denial",
    description: "The stories people tell themselves to survive.",
  },
];

type NodeWithPosition = MythologyNode & {
  x: number;
  y: number;
  center?: boolean;
  themes?: string[];
};

export default function MythologyMap({ map }: { map: MythologyMapData }) {
  const [activeNodeId, setActiveNodeId] = useState(map.center.id);

  const [activeTheme, setActiveTheme] = useState<string | null>(null);

  const [discoveredIds, setDiscoveredIds] = useState<string[]>([map.center.id]);

  const [caseNoteIds, setCaseNoteIds] = useState<string[]>([]);

  const nodes = useMemo<NodeWithPosition[]>(
    () => [
      {
        ...map.center,
        x: 50,
        y: 50,
        center: true,
      },
      ...map.nodes.map((node, index) => ({
        ...node,
        x: positions[index]?.x ?? 50,
        y: positions[index]?.y ?? 50,
        center: false,
      })),
    ],
    [map],
  );

  const activeNode = nodes.find((node) => node.id === activeNodeId) ?? nodes[0];

  const activeThemeData =
    THEMES.find((theme) => theme.id === activeTheme) ?? null;

  const discovered = useMemo(() => new Set(discoveredIds), [discoveredIds]);
  const caseNotes = useMemo(() => new Set(caseNoteIds), [caseNoteIds]);
  const discoveryPercent = Math.round((discovered.size / nodes.length) * 100);
  const discoveryNote = discovered.size === nodes.length
    ? {
        title: "The pattern is complete",
        body: "Every route returns to the same pressure point: performance replacing truth.",
      }
    : discovered.size >= 6
      ? {
          title: "The town is part of the phenomenon",
          body: "The Harlequin is not isolated from Mercy Harbor. It is sustained by the relationships around it.",
        }
      : discovered.size >= 3
        ? {
            title: "A pattern is emerging",
            body: "Identity, memory and performance repeatedly cross the same people, objects and places.",
          }
        : {
            title: "Follow the first thread",
            body: "Examine a connected record to reconstruct how Mercy Harbor performs its own mythology.",
          };

  function nodeMatchesTheme(node: NodeWithPosition) {
    if (!activeTheme) return true;

    return node.themes?.includes(activeTheme) ?? false;
  }

  function isConnected(nodeId: string) {
    if (nodeId === activeNodeId) return true;

    return map.connections.some(
      (connection) =>
        (connection.from === activeNodeId && connection.to === nodeId) ||
        (connection.to === activeNodeId && connection.from === nodeId),
    );
  }

  function selectNode(nodeId: string) {
    setActiveNodeId(nodeId);
    setActiveTheme(null);
    setDiscoveredIds((current) => current.includes(nodeId) ? current : [...current, nodeId]);
    if (nodeId !== map.center.id) setCaseNoteIds(addCaseNoteId(nodeId));
  }

  useEffect(() => {
    setCaseNoteIds(readCaseNoteIds());
  }, []);

  const statusMessage = activeThemeData
    ? `Theme filter selected: ${activeThemeData.title}. ${nodes.filter((node) => node.themes?.includes(activeThemeData.id)).length} matching records.`
    : `Selected ${activeNode.type}: ${activeNode.title}. ${discovered.size} of ${nodes.length} records examined. ${discoveryNote.title}.${caseNotes.has(activeNode.id) ? " Saved to Case Notes." : ""}`;

  return (
    <main className={styles.page}>
      <section className={styles.header}>
        <p>The Harlequin · Season One</p>

        <h1>Mythology Map</h1>

        <p className={styles.intro}>
          A living index of the people, places, artifacts and events that shape
          the Mercy Harbor story.
        </p>
      </section>

      <section className={styles.themeBar} aria-labelledby="mythology-themes-title">
        <h2 id="mythology-themes-title" className={styles.srOnly}>Filter the mythology map by theme</h2>
        <p aria-hidden="true">Read the season by theme</p>
        <button
          className={!activeTheme ? styles.activeThemeButton : ""}
          onClick={() => setActiveTheme(null)}
          aria-pressed={!activeTheme}
          aria-controls="mythology-map-nodes"
        >
          All
        </button>

        {THEMES.map((theme) => (
          <button
            key={theme.id}
            className={activeTheme === theme.id ? styles.activeThemeButton : ""}
            onClick={() => setActiveTheme(theme.id)}
            aria-pressed={activeTheme === theme.id}
            aria-controls="mythology-map-nodes"
          >
            {theme.title}
          </button>
        ))}
      </section>

      <p className={styles.srOnly} role="status" aria-live="polite" aria-atomic="true">
        {statusMessage}
      </p>

      <section className={styles.layout} aria-labelledby="mythology-map-title">
        <h2 id="mythology-map-title" className={styles.srOnly}>Interactive mythology connections</h2>
        <div className={styles.mapColumn}>
          <div className={styles.mapToolbar}>
            <div>
              <span>Archive reconstruction</span>
              <strong>{discovered.size} / {nodes.length} records examined</strong>
            </div>
            <div
              className={styles.progress}
              role="progressbar"
              aria-label="Mythology records examined"
              aria-valuemin={0}
              aria-valuemax={nodes.length}
              aria-valuenow={discovered.size}
              aria-valuetext={`${discovered.size} of ${nodes.length} records examined`}
            >
              <i style={{ width: `${discoveryPercent}%` }} />
            </div>
          </div>

          <div
            className={styles.map}
            id="mythology-map-nodes"
            role="group"
            aria-label="Mythology records. Choose a record to read its details and connections."
          >
            <span className={styles.mapIndex} aria-hidden="true">MH–01 · Interpretive network</span>
          <svg className={styles.svg} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
            {map.connections.map((connection) => {
              const from = nodes.find((node) => node.id === connection.from);

              const to = nodes.find((node) => node.id === connection.to);

              if (!from || !to) return null;

              const highlighted =
                connection.from === activeNodeId ||
                connection.to === activeNodeId;
              const connectionDiscovered =
                discovered.has(connection.from) && discovered.has(connection.to);

              return (
                <g key={`${connection.from}-${connection.to}`}>
                  <line
                    x1={from.x}
                    y1={from.y}
                    x2={to.x}
                    y2={to.y}
                    className={highlighted ? styles.activeLine : connectionDiscovered ? styles.discoveredLine : styles.line}
                  />

                  {highlighted && (
                    <text
                      x={(from.x + to.x) / 2}
                      y={(from.y + to.y) / 2}
                      className={styles.label}
                    >
                      {connection.label}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>

          {nodes.map((node) => {
            const visible = nodeMatchesTheme(node);

            return (
              <button
                key={node.id}
                className={[
                  styles.node,

                  node.center ? styles.centerNode : "",

                  activeNodeId === node.id ? styles.activeNode : "",

                  !visible ? styles.hiddenNode : "",

                  !isConnected(node.id) ? styles.dimmed : "",
                ].join(" ")}
                style={{
                  left: `${node.x}%`,
                  top: `${node.y}%`,
                }}
                onClick={() => selectNode(node.id)}
                aria-label={`${node.title}, ${node.type}`}
                aria-pressed={activeNodeId === node.id && !activeTheme}
                aria-controls="mythology-details"
                disabled={!visible}
              >
                <span>{node.type}</span>

                <strong>{node.title}</strong>

                <small>
                  {discovered.has(node.id) ? "Examined" : "Unexamined"}
                  {caseNotes.has(node.id) ? " · Case Notes" : ""}
                </small>
              </button>
            );
          })}
          </div>

          <section className={styles.discoveryNote} aria-labelledby="discovery-note-title">
            <p>Field note · {String(discovered.size).padStart(2, "0")}</p>
            <h3 id="discovery-note-title">{discoveryNote.title}</h3>
            <div>
              <span>{discoveryNote.body}</span>
              <Link href="/archive">Review Case Notes →</Link>
            </div>
          </section>
        </div>

        <aside
          className={styles.panel}
          id="mythology-details"
          aria-labelledby="mythology-details-title"
        >
          {activeThemeData ? (
            <>
              <span>Theme</span>

              <h2 id="mythology-details-title">{activeThemeData.title}</h2>

              <p>{activeThemeData.description}</p>

              <div className={styles.connections}>
                <h3>Appears In</h3>

                {nodes
                  .filter((node) => node.themes?.includes(activeThemeData.id))
                  .map((node) => (
                    <button
                      key={node.id}
                      onClick={() => selectNode(node.id)}
                      aria-controls="mythology-details"
                    >
                      <strong>{node.title}</strong>

                      <span>{node.type}</span>
                    </button>
                  ))}
              </div>
            </>
          ) : (
            <>
              <span>{activeNode.type}</span>

              <h2 id="mythology-details-title">{activeNode.title}</h2>

              <p>{activeNode.summary}</p>
              {activeNode.rule && (
                <div className={styles.ruleBox}>
                  <span className={styles.ruleLabel}>Mythology Rule</span>

                  <p className={styles.ruleText}>{activeNode.rule}</p>
                </div>
              )}

              {activeNode.storyQuestions?.length ? (
                <div className={styles.questionsBox}>
                  <span className={styles.questionsLabel}>Story Questions</span>

                  <ul className={styles.questionsList}>
                    {activeNode.storyQuestions.map((question) => (
                      <li key={question}>{question}</li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <div className={styles.connections}>
                <h3>Connected To</h3>

                {map.connections
                  .filter(
                    (connection) =>
                      connection.from === activeNode.id ||
                      connection.to === activeNode.id,
                  )
                  .map((connection) => {
                    const otherId =
                      connection.from === activeNode.id
                        ? connection.to
                        : connection.from;

                    const other = nodes.find((node) => node.id === otherId);

                    if (!other) return null;

                    return (
                      <button
                        key={`${connection.from}-${connection.to}`}
                        onClick={() => selectNode(other.id)}
                        aria-controls="mythology-details"
                      >
                        <strong>{other.title}</strong>

                        <span>{connection.label}</span>
                      </button>
                    );
                  })}
              </div>
            </>
          )}
        </aside>
      </section>
    </main>
  );
}
