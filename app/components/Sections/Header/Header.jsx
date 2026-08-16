"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./Header.module.css";
import { SearchIcon, BagIcon, MenuIcon, CloseIcon } from "../../ui/Icons/Icons";

const NAV_LINKS = [
  { label: "Home", href: "#" },
  { label: "Our Bakes", href: "#" },
  { label: "About Us", href: "#" },
  { label: "Custom Orders", href: "#" },
  { label: "Contact", href: "#" },
];

export default function Header({ activeLabel = "Home", cartCount = 0 }) {
  const [open, setOpen] = useState(false);

  // lock body scroll while the mobile nav is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          <Image
            src="/logo.png"
            alt="Bake It Up"
            width={320}
            height={320}
            className={styles.logoImage}
            priority
          />
        </Link>

        <nav className={`${styles.nav} ${open ? styles.navOpen : ""}`}>
          <ul className={styles.navList}>
            {NAV_LINKS.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className={`${styles.navLink} ${
                    item.label === activeLabel ? styles.active : ""
                  }`}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <button className={styles.iconBtn} aria-label="Search">
            <SearchIcon />
          </button>

          <button className={styles.iconBtn} aria-label="Cart">
            <BagIcon />
            {cartCount > 0 && (
              <span className={styles.cartBadge}>{cartCount}</span>
            )}
          </button>

          <button
            type="button"
            className={styles.menuToggle}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {open && (
        <div
          className={styles.overlay}
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}
    </header>
  );
}