"use client";

import styles from "./SidebarInfoRow.module.css";
import AtlasIcon from "./AtlasIcon";

type Props = {
  icon: string;
  label: string;
  value?: string | number;
};

export default function SidebarInfoRow({ icon, label, value }: Props) {
  if (!value) return null;

  return (
    <div className={styles.row}>
      <AtlasIcon name={icon as any} size={22} />

      <div className={styles.text}>
        <span>{label}</span>

        <strong>{value}</strong>
      </div>
    </div>
  );
}