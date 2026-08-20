"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef } from "react";
import type { ArchiveRecord } from "@/lib/archive-types";
import { getRecordHref } from "@/lib/archive-utils";
import styles from "./CaseNotesDrawer.module.css";

export type CaseDiscovery = {
  id: string;
  unlockEpisode: number;
  requiredIds: string[];
  title: string;
  description: string;
};

export const caseDiscoveries: CaseDiscovery[] = [
  {
    id: "fire-origin",
    unlockEpisode: 1,
    requiredIds: ["fire-department-report", "witness-statement-001"],
    title: "The fire began somewhere else",
    description: "The witness places the first light beyond the origin recorded in the official fire report.",
  },
  {
    id: "room-seventeen",
    unlockEpisode: 5,
    requiredIds: ["property-survey-room-17", "maintenance-log-1987"],
    title: "The room was removed from the record",
    description: "The survey and maintenance log describe the same service space after the approved plan stopped naming it.",
  },
  {
    id: "uncredited-role",
    unlockEpisode: 2,
    requiredIds: ["burned-theater-program", "costume-vault-inventory"],
    title: "The final performance had an uncredited role",
    description: "A costume was issued for a performer who does not appear in the surviving theater program.",
  },
  {
    id: "altered-metadata",
    unlockEpisode: 3,
    requiredIds: ["missing-photograph", "grace-whitlock"],
    title: "The archive metadata was deliberately altered",
    description: "The photograph was preserved, but its accession trail was changed so the record could no longer be found normally.",
  },
];

type Props = {
  open: boolean;
  records: ArchiveRecord[];
  pinnedIds: string[];
  throughEpisode: number;
  onClose: () => void;
  onRemove: (id: string) => void;
};

function titleOf(record: ArchiveRecord) {
  return record.name ?? record.title ?? record.id;
}

export function discoveryIsComplete(discovery: CaseDiscovery, pinnedIds: string[], throughEpisode: number) {
  return discovery.unlockEpisode <= throughEpisode && discovery.requiredIds.every((id) => pinnedIds.includes(id));
}

export default function CaseNotesDrawer({ open, records, pinnedIds, throughEpisode, onClose, onRemove }: Props) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const recordMap = useMemo(() => new Map(records.map((record) => [record.id, record])), [records]);
  const pinnedRecords = pinnedIds.map((id) => recordMap.get(id)).filter((record): record is ArchiveRecord => Boolean(record));
  const completedCount = caseDiscoveries.filter((discovery) => discoveryIsComplete(discovery, pinnedIds, throughEpisode)).length;

  useEffect(() => {
    if (!open) return;
    previousFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = drawerRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocusRef.current?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className={styles.layer}>
      <button type="button" className={styles.backdrop} onClick={onClose} aria-label="Close Case Notes" />
      <aside ref={drawerRef} id="case-notes-panel" className={styles.drawer} role="dialog" aria-modal="true" aria-labelledby="case-notes-title">
        <header className={styles.header}>
          <div>
            <p>Mercy Harbor · Personal file</p>
            <h2 id="case-notes-title">Case Notes</h2>
          </div>
          <button ref={closeButtonRef} type="button" onClick={onClose} aria-label="Close Case Notes">×</button>
        </header>

        <div className={styles.summary}>
          <span>{pinnedRecords.length} records pinned</span>
          <strong>{completedCount} / {caseDiscoveries.length} findings</strong>
        </div>

        <section className={styles.records} aria-labelledby="pinned-records-title">
          <div className={styles.sectionTitle}>
            <h3 id="pinned-records-title">Pinned records</h3>
            <span>{pinnedRecords.length.toString().padStart(2, "0")}</span>
          </div>
          {pinnedRecords.length === 0 ? (
            <p className={styles.empty}>Pin records from the catalogue. Certain combinations reveal contradictions in Mercy Harbor&apos;s official history.</p>
          ) : (
            <ul>
              {pinnedRecords.map((record) => (
                <li key={record.id}>
                  <Link href={getRecordHref(record)} onClick={onClose}>
                    <small>{record.type}</small>
                    <span>{titleOf(record)}</span>
                  </Link>
                  <button type="button" onClick={() => onRemove(record.id)} aria-label={`Remove ${titleOf(record)} from Case Notes`}>Remove</button>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className={styles.findings} aria-labelledby="findings-title" aria-live="polite">
          <div className={styles.sectionTitle}>
            <h3 id="findings-title">Cross-references</h3>
            <span>{completedCount.toString().padStart(2, "0")}</span>
          </div>
          <ol>
            {caseDiscoveries.map((discovery, index) => {
              const episodeLocked = throughEpisode < discovery.unlockEpisode;
              const matched = discovery.requiredIds.filter((id) => pinnedIds.includes(id)).length;
              const complete = discoveryIsComplete(discovery, pinnedIds, throughEpisode);

              return (
                <li key={discovery.id} className={complete ? styles.complete : ""}>
                  <div className={styles.findingMeta}>
                    <span>Finding {(index + 1).toString().padStart(2, "0")}</span>
                    <small>{episodeLocked ? `Sealed · Episode ${discovery.unlockEpisode}` : `${matched} / ${discovery.requiredIds.length} records`}</small>
                  </div>
                  {episodeLocked ? (
                    <p>Later-season cross-reference. Increase Story Knowledge when you are ready.</p>
                  ) : complete ? (
                    <>
                      <h4>{discovery.title}</h4>
                      <p>{discovery.description}</p>
                    </>
                  ) : (
                    <>
                      <h4>Contradiction incomplete</h4>
                      <div className={styles.requirements}>
                        {discovery.requiredIds.map((id) => {
                          const record = recordMap.get(id);
                          const found = pinnedIds.includes(id);
                          return <span key={id} className={found ? styles.found : ""}>{found ? "Found" : "Missing"} · {record ? titleOf(record) : id}</span>;
                        })}
                      </div>
                    </>
                  )}
                </li>
              );
            })}
          </ol>
        </section>
      </aside>
    </div>
  );
}
