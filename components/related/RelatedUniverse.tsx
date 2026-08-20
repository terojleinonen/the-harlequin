import Link from "next/link";
import styles from "./RelatedUniverse.module.css";

type Props = {
  mythology?: string[];
  episodes?: string[];
  investigations?: string[];
};

export default function RelatedUniverse({
  mythology = [],
  episodes = [],
  investigations = [],
}: Props) {
  if (
    mythology.length === 0 &&
    episodes.length === 0 &&
    investigations.length === 0
  ) {
    return null;
  }

  return (
    <section className={styles.panel}>
      <h2>Connected Universe</h2>

      {mythology.length > 0 && (
        <div className={styles.group}>
          <h3>Mythology</h3>

          {mythology.map((id) => (
            <Link key={id} href="/mythology">
              {id}
            </Link>
          ))}
        </div>
      )}

      {episodes.length > 0 && (
        <div className={styles.group}>
          <h3>Story Atlas</h3>

          {episodes.map((id) => (
            <Link key={id} href="/story">
              {id}
            </Link>
          ))}
        </div>
      )}

      {investigations.length > 0 && (
        <div className={styles.group}>
          <h3>Investigations</h3>

          {investigations.map((id) => (
            <Link key={id} href={`/evidence/${id}`}>
              {id}
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
