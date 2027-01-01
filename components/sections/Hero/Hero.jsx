"use client";

import Image from "next/image";
import styles from "./Hero.module.css";

import Button from "@/components/ui/Button/Button";
import FeatureItem from "@/components/ui/FeatureItem/FeatureItem";
import { useState } from "react";
import {
  LeafIcon,
  HeartIcon,
  GiftIcon,
  ArrowRightIcon,
} from "@/components/ui/Icons/Icons";
import OrderCustomModal from "@/components/sections/CustomOrders/OrderCustomModal";

import { useThemeId } from "@/hooks/useThemeId";
import { themes } from "@/lib/theme/themes";

const HERO_FEATURES = [
  { icon: <LeafIcon />, title: "Premium", subtitle: "Ingredients" },
  { icon: <HeartIcon />, title: "Made Fresh", subtitle: "To Order" },
  { icon: <GiftIcon />, title: "Carefully Packed", subtitle: "With Love" },
];

export default function Hero() {
      const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
      const themeId = useThemeId();
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.glow}></div>

      <div className={styles.inner}>
        {/* LEFT */}
        <div className={styles.copy}>
          <div className={styles.eyebrow}>
            <span className={styles.lineIcon}>
              <Image src={themes[themeId].images.leftLeaf} alt="" width={26} height={22} />
            </span>

            <span className={styles.eyebrowText}>
              Made with love, just for you
            </span>

            <span className={styles.lineIcon}>
              <Image src={themes[themeId].images.rightLeaf} alt="" width={46} height={22} />
            </span>
          </div>

          <h1 className={styles.heading}>
            <span className={styles.headingDark}>{themes[themeId].landingTitle1}</span>

            <div className={styles.row}>
              <span className={styles.headingDark}>{themes[themeId].landingTitle2}</span>
              <span className={styles.headingScript}>{themes[themeId].landingTitle3},</span>
            </div>

            <span className={styles.headingScriptLarge}>{themes[themeId].landingTitle4}</span>
          </h1>

          <div className={styles.headingUnderline}></div>

          <p className={styles.description}>
            {themes[themeId].description1}
            <br />
            {themes[themeId].description2}
          </p>

          <div className={styles.actions}>
            <Button variant="primary" href="/order" icon={<ArrowRightIcon />}>
              Shop Our Bakes
            </Button>

            <Button variant="secondary" onClick={() => setIsOrderModalOpen(true)} icon={<HeartIcon />}>
              Custom Orders
            </Button>
          </div>
        </div>

        {/* RIGHT */}
        <div className={styles.visual}>
          <div className={styles.cookies}>
            <Image
              src={themes[themeId].images.landingImage}
              alt="Freshly baked cookies"
              width={980}
              height={860}
              priority
              className={styles.cookiesImage}
            />
          </div>

          {/* RIGHT-SIDE DOODLES */}
          <div className={styles.doodles}>
            {/* Leaf sprig — replaces the old smiley/arrow entirely */}
            <span className={`${styles.doodleLeaf} ${styles.topLeaf}`}>
              <Image src={themes[themeId].images.landingLeaf} alt="" width={90} height={43} />
            </span>

            {/* Large heart between text + cookies */}
            <svg
              className={`${styles.doodleSvg} ${styles.middleHeart}`}
              viewBox="0 0 80 80"
              aria-hidden="true"
            >
              <path
                d="M40 67 C35 60 13 47 13 28 C13 16 27 11 35 20 L40 26 L45 20 C53 11 67 16 67 28 C67 47 45 60 40 67Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>

            {/* Dotted curved line, ending in a flourish curl */}
            <svg
              className={`${styles.doodleSvg} ${styles.dottedArrow}`}
              viewBox="0 0 150 160"
              aria-hidden="true"
            >
              <path
                d="M25 15 C110 25 135 80 95 125 C83 139 68 145 50 147"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeDasharray="2 9"
                strokeLinecap="round"
              />
              <path
                d="M40 150C40 150 32 145 32 140C32 137 36 136 40 140C44 136 48 137 48 140C48 145 40 150 40 150Z"
                fill="currentColor"
              />
            </svg>

            {/* Small heart */}
            <svg
              className={`${styles.doodleSvg} ${styles.smallHeart}`}
              viewBox="0 0 50 50"
              aria-hidden="true"
            >
              <path
                d="M25 42 C22 37 9 29 9 18 C9 11 18 8 23 14 L25 17 L27 14 C32 8 41 11 41 18 C41 29 28 37 25 42Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>

            {/* Tiny decorative dots */}
            <span className={`${styles.doodleDot} ${styles.dotOne}`} />
            <span className={`${styles.doodleDot} ${styles.dotTwo}`} />
            <span className={`${styles.doodleDot} ${styles.dotThree}`} />
            <span className={`${styles.doodleDot} ${styles.dotFour}`} />
          </div>
        </div>
      </div>

      {/* LEFT-SIDE DOODLES — sits over the whole hero, independent of the grid */}
      <div className={styles.leftDoodles}>
        <span className={`${styles.doodleLeaf} ${styles.leftLeafTop}`}>
          <Image src={themes[themeId].images.leftLeaf} alt="" width={70} height={34} />
        </span>

        <svg
          className={`${styles.doodleSvg} ${styles.leftSmallHeart}`}
          viewBox="0 0 50 50"
          aria-hidden="true"
        >
          <path
            d="M25 42 C22 37 9 29 9 18 C9 11 18 8 23 14 L25 17 L27 14 C32 8 41 11 41 18 C41 29 28 37 25 42Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>

        <span className={`${styles.doodleDot} ${styles.leftDotOne}`} />
        <span className={`${styles.doodleDot} ${styles.leftDotTwo}`} />
      </div>

      {/* FEATURE SECTION */}
      <div className={styles.features}>
        {HERO_FEATURES.map((feature) => (
          <FeatureItem
            key={feature.title}
            icon={feature.icon}
            title={feature.title}
            subtitle={feature.subtitle}
          />
        ))}
      </div>

      {/* WAVE BAND */}
      <div className={styles.bottomArea}></div>

      {/* DECORATIONS */}
      <div className={styles.leftDecoration}></div>
             <OrderCustomModal
              isOpen={isOrderModalOpen}
              onClose={() => setIsOrderModalOpen(false)}
            />
    </section>
  );
}