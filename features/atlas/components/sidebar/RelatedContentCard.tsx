"use client";

import { useState } from "react";
import styles from "./RelatedContentCard.module.css";
import { displayName } from "../../utils/displayName";
import AtlasIcon from "./AtlasIcon";

export type RelatedSection = {
  id: string;
  title: string;
  items?: string[];
  icon: string;
};

type Props = {
  sections: RelatedSection[];
};

export default function RelatedContentCard({ sections }: Props) {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <section className={styles.card}>
      <span className={styles.label}>Related Content</span>

      {sections
        .filter((section) => section.items && section.items.length > 0)
        .map((section) => {
          const expanded = open === section.id;

          return (
            <div key={section.id} className={styles.group}>
              <button
                className={styles.header}
                onClick={() => setOpen(expanded ? null : section.id)}
              >
                <div className={styles.title}>
                  <AtlasIcon name={section.icon as any} size={18} />

                  <span>{section.title}</span>
                </div>

                <div className={styles.meta}>
                  {section.items!.length}

                  <span>{expanded ? "−" : "+"}</span>
                </div>
              </button>

              {expanded && (
                <ul className={styles.items}>
                  {section.items!.map((item) => (
                    <li key={item}>{displayName(item)}</li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
    </section>
  );
}
