"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import styles from "./Navigation.module.css";

const links = [
  { href: "/mercy-harbor", label: "Mercy Harbor", index: "01" },
  { href: "/mythology", label: "Mythology", index: "02" },
  { href: "/story", label: "Story", index: "03" },
  { href: "/archive", label: "Archive", index: "04" },
  { href: "/evidence", label: "Investigation", index: "05" },
  { href: "/dossier", label: "Dossier", index: "06" },
];

function isCurrentRoute(pathname: string, href: string) {
  if (href === "/archive") {
    return ["/archive", "/characters", "/locations", "/events", "/artifacts", "/documents"].some(
      (route) => pathname === route || pathname.startsWith(`${route}/`),
    );
  }

  if (href === "/evidence") {
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return pathname === href;
}

export default function Navigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) return;
      const panelFocusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      );
      const focusable = menuButtonRef.current
        ? [menuButtonRef.current, ...panelFocusable]
        : panelFocusable;
      const first = focusable[0];
      const last = focusable.at(-1);

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <header className={styles.shell}>
      <nav className={styles.nav} aria-label="Primary navigation">
        <Link href="/" className={styles.brand} aria-label="The Harlequin home">
          <span>THE</span>
          <strong>HARLEQUIN</strong>
        </Link>

        <div className={styles.desktopLinks}>
          {links.map((link) => {
            const current = isCurrentRoute(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={current ? "page" : undefined}
                className={current ? styles.active : undefined}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <button
          ref={menuButtonRef}
          className={styles.menuButton}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <span aria-hidden="true" className={styles.menuLabel}>{open ? "Close" : "Menu"}</span>
          <span aria-hidden="true" className={styles.menuIcon}><i /><i /></span>
        </button>
      </nav>

      <div
        id="mobile-navigation"
        ref={panelRef}
        className={`${styles.mobilePanel} ${open ? styles.mobilePanelOpen : ""}`}
        aria-hidden={!open}
      >
        <div className={styles.mobileAtmosphere} aria-hidden="true" />
        <p className={styles.mobileKicker}>Season One · The Cost of Truth</p>
        <div className={styles.mobileLinks}>
          {links.map((link) => {
            const current = isCurrentRoute(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                tabIndex={open ? 0 : -1}
                aria-current={current ? "page" : undefined}
                className={current ? styles.mobileActive : undefined}
              >
                <span>{link.index}</span>
                {link.label}
              </Link>
            );
          })}
        </div>
        <div className={styles.mobileFooter}>
          <span>Mercy Harbor, New England</span>
          <span>Case year 2026</span>
        </div>
      </div>
    </header>
  );
}
