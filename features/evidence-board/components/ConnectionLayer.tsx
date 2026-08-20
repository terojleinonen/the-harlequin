import styles from "../styles/ConnectionLayer.module.css";

export default function ConnectionLayer() {
  return (
    <>
      <div className={`${styles.thread} ${styles.t1}`} />

      <div className={`${styles.thread} ${styles.t2}`} />

      <div className={`${styles.thread} ${styles.t3}`} />

      <div className={`${styles.thread} ${styles.t4}`} />
    </>
  );
}
