"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Header.module.css";
import { SearchIcon, BagIcon, MenuIcon, CloseIcon } from "@/components/ui/Icons/Icons";

import { useThemeId } from "@/hooks/useThemeId";
import { themes } from "@/lib/theme/themes";

const NAV_LINKS = [
  { label: "Home", href: "/", sectionId: "hero" },
  { label: "Make a order", href: "/order" },
  { label: "Contact us", href: "/#contact", sectionId: "contact" },
];

export default function Header({ cartCount = 0 }) {
  const [open, setOpen] = useState(false);
  const [activeLabel, setActiveLabel] = useState("Home");
  const pathname = usePathname();
  const themeId = useThemeId();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // scroll-spy for Home / Contact us while on the homepage;
  // otherwise highlight based on the current route
  useEffect(() => {
    if (pathname !== "/") {
      const match = NAV_LINKS.find((l) => l.href === pathname);
      setActiveLabel(match ? match.label : "");
      return;
    }

    const sections = NAV_LINKS
      .filter((l) => l.sectionId)
      .map((l) => ({ ...l, el: document.getElementById(l.sectionId) }))
      .filter((l) => l.el);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const match = sections.find((s) => s.el === entry.target);
            if (match) setActiveLabel(match.label);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s.el));
    return () => observer.disconnect();
  }, [pathname]);

  const handleNavClick = useCallback(
    (item) => (e) => {
      setOpen(false);
      if (!item.sectionId) return; // plain route, e.g. /order

      if (pathname === "/") {
        e.preventDefault();
        document
          .getElementById(item.sectionId)
          ?.scrollIntoView({ behavior: "smooth" });
        setActiveLabel(item.label);
      }
      // else: let Link do a normal nav to "/#section"
    },
    [pathname]
  );

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          <Image
            src={themes[themeId].images.logo}
            alt="Bake It Up"
            width={320}
            height={320}
            className={styles.logoImage}
            priority
          />
        </Link>

        <nav className={`${styles.nav} ${open ? styles.navOpen : ""}`}>
  <div className={styles.navHeader}>
    <span className={styles.navBrand}>Menu</span>
    <button
      type="button"
      className={styles.navClose}
      aria-label="Close menu"
      onClick={() => setOpen(false)}
    >
      <CloseIcon />
    </button>
  </div>

  <ul className={styles.navList}>
    {NAV_LINKS.map((item) => (
      <li key={item.label} className={styles.navItem}>
        <Link
          href={item.href}
          className={`${styles.navLink} ${
            item.label === activeLabel ? styles.active : ""
          }`}
          onClick={handleNavClick(item)}
        >
          {item.label}
        </Link>
      </li>
    ))}
  </ul>

  <div className={styles.navFooter}>
    <span className={styles.navFooterHeart}>♡</span>
    Made with love, just for you
  </div>
</nav>

        <div className={styles.actions}>
        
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