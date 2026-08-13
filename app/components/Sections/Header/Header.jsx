"use client";

import { useState } from "react";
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

      </div>
    </header>
  );
}