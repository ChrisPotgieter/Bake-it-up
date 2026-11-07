import Image from "next/image";
import styles from "./ComingSoon.module.css";

import { HeartIcon } from "@/components/ui/Icons/Icons";

export default function ComingSoon() {
  return (
    <main className={styles.page}>
      {/* Background decorations */}
      <div className={styles.backgroundShape} />
      <div className={styles.dots} />

      {/* Logo */}
      <header className={styles.header}>
        <Image
          src="/Logo.png"
          alt="Bake It Up"
          width={320}
          height={320}
          className={styles.logo}
          priority
        />
      </header>

      <section className={styles.hero}>
        {/* LEFT */}
        <div className={styles.content}>
          <div className={styles.eyebrow}>
            <span>♡</span>
            <span>Something sweet is coming</span>
            <span>♡</span>
          </div>

          <h1 className={styles.heading}>
            <span className={styles.darkText}>
              Our website is
            </span>

            <span className={styles.scriptText}>
              baking...
            </span>
          </h1>

          <div className={styles.underline}>
            <span />
            <HeartIcon filled />
            <span />
          </div>

          <p className={styles.mainText}>
            We're putting the finishing touches on our
            <br className={styles.desktopBreak} />
            little corner of the internet.
          </p>

          <p className={styles.secondaryText}>
            In the meantime, our kitchen is still busy
            baking delicious treats made with love.
          </p>

          <div className={styles.contact}>
            <p className={styles.contactHeading}>
              Need to get in touch?
            </p>

            <div className={styles.contactLinks}>
              <a href="mailto:yolandiesmit98@gmail.com">
                <span className={styles.contactIcon}>✉</span>

                <span>
                  <small>Email us</small>
                  yolandiesmit98@gmail.com
                </span>
              </a>

              <a
                href="https://wa.me/27710406744"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className={styles.contactIcon}>♡</span>

                <span>
                  <small>WhatsApp us</small>
                  +27 71 040 6744
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className={styles.visual}>
          <div className={styles.imageFrame}>
            <Image
              src="/redVelvetCookies.png"
              alt="Freshly baked cookies"
              fill
              priority
              className={styles.mainImage}
            />
          </div>

          {/* Floating image */}
          <div className={styles.smallImage}>
            <Image
              src="/chockChipCookkieInPlate.png"
              alt="Freshly baked chocolate chip cookie"
              fill
              className={styles.secondaryImage}
            />
          </div>

          {/* Decorative text */}
          <div className={styles.stamp}>
            <span>BAKED</span>
            <HeartIcon filled />
            <span>WITH LOVE</span>
          </div>

          <div className={styles.floatingText}>
            <span>Freshly baked</span>
            <HeartIcon filled />
            <span>just for you</span>
          </div>

          <span className={`${styles.sparkle} ${styles.sparkleOne}`}>
            ✦
          </span>

          <span className={`${styles.sparkle} ${styles.sparkleTwo}`}>
            ✧
          </span>

          <span className={`${styles.heart} ${styles.heartOne}`}>
            ♡
          </span>
        </div>
      </section>

      {/* Bottom */}
      <footer className={styles.footer}>
        <span>Freshly baked treats</span>

        <HeartIcon filled />

        <span>made with love</span>

        <span className={styles.footerDot}>•</span>

        <span>See you soon!</span>
      </footer>
    </main>
  );
}