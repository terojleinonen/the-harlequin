import Link from "next/link";
import styles from "./SiteFooter.module.css";

const footerLinks = [
  { href: "/story", label: "Season One" },
  { href: "/dossier", label: "Series Dossier" },
  { href: "/mercy-harbor", label: "Mercy Harbor Atlas" },
  { href: "/archive", label: "Town Archive" },
  { href: "/evidence", label: "Investigation" },
];

export default function SiteFooter() {
  return (
    <footer className={styles.footer} aria-label="Series information">
      <div className={styles.identity}>
        <span className={styles.mark} aria-hidden="true">H</span>
        <div>
          <p>The Harlequin</p>
          <span>A Supernatural Crime Anthology</span>
        </div>
      </div>

      <nav className={styles.links} aria-label="Footer navigation">
        {footerLinks.map((link) => (
          <Link key={link.href} href={link.href}>{link.label}</Link>
        ))}
      </nav>

      <div className={styles.world}>
        <p>Season One · The Cost of Truth</p>
        <span>Mercy Harbor, New England · Case year 2026</span>
        <small>This is an original fictional universe. All characters, places, and events are fictional.</small>
      </div>
    </footer>
  );
}
