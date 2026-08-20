"use client";

import styles from "./AtmosphereLayer.module.css";

export default function AtmosphereLayer() {
  return (
    <>
      <div className={styles.vignette} />

      <div className={styles.fogOne} />
      <div className={styles.fogTwo} />

      <div className={styles.lightGlow} />
    </>
  );
}