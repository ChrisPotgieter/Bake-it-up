"use client";

import Image from "next/image";
import Link from "next/link";
import styles from "./Footer.module.css";
import { HeartIcon, ArrowRightIcon } from "@/components/ui/Icons/Icons";
import { useThemeId } from "@/hooks/useThemeId";
import { themes } from "@/lib/theme/themes";

export default function Footer() {
    const themeId = useThemeId();
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>

        {/* 1. LOGO */}
        <Link href="/" className={styles.logo}>
          <Image
            src={themes[themeId].images.logo}
            alt="Bake It Up"
            width={320}
            height={320}
            className={styles.logoImage}
          />
        </Link>

        {/* 2. DESCRIPTION */}
        <div className={styles.brand}>
          <div className={styles.tagline}>
            <Image src={themes[themeId].images.leftLeaf} alt="" width={42} height={22} />
            <span>Made with love, just for you</span>
            <Image src={themes[themeId].images.rightLeaf} alt="" width={42} height={22} />
          </div>

          <div className={styles.divider}>
            <span />
            <HeartIcon />
            <span />
          </div>

          <p className={styles.brandText}>
            Delicious treats baked fresh,
            <br />
            just for you.
          </p>

          <div className={styles.socials}>
            <a
  href="https://www.facebook.com/profile.php?id=61592033913874"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Facebook"
>
  f
</a>

           

            <a href="mailto:bakeitup.orders@gmail.com" aria-label="Email">
              ✉
            </a>
          </div>
        </div>

        {/* 3. EXPLORE */}
        <div className={styles.links}>
          <div className={styles.sectionTitle}>
            <HeartIcon />
            <h3>Explore</h3>
          </div>

          <nav>
            <Link href="/">Home</Link>

            <Link href="/order">
              Make an order
              <ArrowRightIcon />
            </Link>

            <Link href="/#contact">
              Contact us
              <ArrowRightIcon />
            </Link>
          </nav>
        </div>

        {/* 4. GET IN TOUCH */}
        <div className={styles.contact}>
          <div className={styles.sectionTitle}>
            <HeartIcon />
            <h3>Get in Touch</h3>
          </div>

          <div className={styles.contactDetails}>
            <div className={styles.contactItem}>
              <span>☎</span>
              <a href="tel:0710406744">071 040 6744</a>
            </div>

            <div className={styles.contactItem}>
              <span>✉</span>
              <a href="mailto:bakeitup.orders@gmail.com">
                bakeitup.orders@gmail.com
              </a>
            </div>
          </div>

          <p className={styles.contactText}>
            Have a question or want to
            <br />
            place an order?
          </p>
        </div>

        {/* 5. COOKIE */}
        <div className={styles.footerImage}>
          <Image src={themes[themeId].images.cookie1} alt="" width={380} height={340} />
        </div>
      </div>

      {/* THANK YOU */}
      <div className={styles.bottomMessage}>
        <Image src={themes[themeId].images.leftLeaf} alt="" width={55} height={26} />
        <HeartIcon />
        <span>Thank you for supporting small & sweet!</span>
        <HeartIcon />
        <Image src={themes[themeId].images.rightLeaf} alt="" width={55} height={26} />
      </div>

      {/* COPYRIGHT */}
      <div className={styles.bottom}>
        <span>© 2026 Bake It Up! All rights reserved.</span>

        <div className={styles.legal}>
          <Link href="/privacy">Privacy Policy</Link>
          <HeartIcon />
          <Link href="/terms">Terms & Conditions</Link>
        </div>
      </div>

      {/* DECORATIONS */}
      <div className={styles.decorHeart}>♡</div>
      <div className={styles.decorDot} />
      <div className={styles.decorLeaf}>
        <Image src={themes[themeId].images.rightLeaf} alt="" width={80} height={38} />
      </div>
    </footer>
  );
}