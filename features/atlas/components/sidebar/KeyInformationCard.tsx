"use client";

import styles from "./KeyInformationCard.module.css";
import SidebarInfoRow from "./SidebarInfoRow";

export type InfoItem = {
  icon: string;
  label: string;
  value?: string | number;
};

type Props = {
  title?: string;
  items: InfoItem[];
};

export default function KeyInformationCard({
  title = "Key Information",
  items,
}: Props) {
  return (
    <section className={styles.card}>
      <span className={styles.label}>
        {title}
      </span>

      <div className={styles.rows}>
        {items.map((item) => (
          <SidebarInfoRow
            key={item.label}
            {...item}
          />
        ))}
      </div>
    </section>
  );
}