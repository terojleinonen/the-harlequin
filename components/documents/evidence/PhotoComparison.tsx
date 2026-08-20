"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./PhotoComparison.module.css";

type Difference = {
  title: string;
  description: string;
};

type Props = {
  before: string;
  after: string;
  differences: Difference[];
};

export default function PhotoComparison({ before, after, differences }: Props) {
  const [showAfter, setShowAfter] = useState(false);

  return (
    <section className={styles.viewer}>
      <header className={styles.header}>
        <h2>Photographic Comparison</h2>

        <button type="button" onClick={() => setShowAfter(!showAfter)}>
          {showAfter ? "Show Copy A" : "Show Copy B"}
        </button>
      </header>

      <div className={styles.imageFrame}>
        <Image
          src={showAfter ? after : before}
          alt=""
          fill
          className={styles.image}
        />
      </div>

      <div className={styles.notes}>
        {differences.map((item) => (
          <article key={item.title} className={styles.note}>
            <h3>{item.title}</h3>

            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
