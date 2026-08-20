import Link from "next/link";
import styles from "./styles/WorldPoster.module.css";

type Props = {
  title: string;
  subtitle: string;
  image: string;
  href: string;
};

export default function WorldPoster({
  title,
  subtitle,
  image,
  href,
}: Props) {
  return (
    <Link
      href={href}
      className={styles.poster}
    >
      <img
        src={image}
        alt={title}
      />

      <div className={styles.overlay}>
        <p>{subtitle}</p>
      </div>
    </Link>
  );
}