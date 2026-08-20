import styles from "./EvidenceStamp.module.css";

export default function EvidenceStamp({ status }: { status: string }) {
  return <div className={styles.stamp}>{status}</div>;
}
