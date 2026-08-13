import Image from "next/image";
import styles from "./Hero.module.css";

import Button from "../../ui/Button/Button";
import FeatureItem from "../../FeatureItem/FeatureItem";

import {
  LeafIcon,
  HeartIcon,
  GiftIcon,
  ArrowRightIcon,
} from "../../ui/Icons/Icons";

const HERO_FEATURES = [
  {
    icon: <LeafIcon />,
    title: "Premium",
    subtitle: "Ingredients",
  },
  {
    icon: <HeartIcon />,
    title: "Made Fresh",
    subtitle: "To Order",
  },
  {
    icon: <GiftIcon />,
    title: "Carefully Packed",
    subtitle: "With Love",
  },
];

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.glow}></div>

      <div className={styles.inner}>
        {/* LEFT */}
        <div className={styles.copy}>
          <div className={styles.eyebrow}>
            <span className={styles.lineIcon}>
              <Image
                src="/leaf.png"
                alt=""
                width={26}
                height={22}
              />
            </span>

            <span className={styles.eyebrowText}>
              Made with love, just for you
            </span>

            <span className={styles.lineIcon}>
              <Image
                src="/leaf.png"
                alt=""
                width={26}
                height={22}
              />
            </span>
          </div>

          <h1 className={styles.heading}>
            <span className={styles.headingDark}>Baked</span>

            <div className={styles.row}>
              <span className={styles.headingDark}>with</span>
              <span className={styles.headingScript}>love,</span>
            </div>

            <span className={styles.headingScriptLarge}>
              just for you!
            </span>
          </h1>

          <div className={styles.headingUnderline}></div>

          <p className={styles.description}>
            Delicious treats baked to perfection,
            <br />
            because you deserve the best.
          </p>

          <div className={styles.actions}>
            <Button
              variant="primary"
              href="#bakes"
              icon={<ArrowRightIcon />}
            >
              Shop Our Bakes
            </Button>

            <Button
              variant="secondary"
              href="#custom"
              icon={<HeartIcon />}
            >
              Custom Orders
            </Button>
          </div>
        </div>

        {/* RIGHT */}
        <div className={styles.visual}>
          <div className={styles.cookies}>
            <Image
              src="/cookies.png"
              alt="Freshly baked cookies"
              width={980}
              height={860}
              priority
              className={styles.cookiesImage}
            />
          </div>

          {/* DECORATIVE DOODLES */}
<div className={styles.doodles}>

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


  {/* Curved arrow above cookies */}
  <svg
    className={`${styles.doodleSvg} ${styles.topArrow}`}
    viewBox="0 0 120 90"
    aria-hidden="true"
  >
    <path
      d="M15 18 C5 42 24 65 53 63 C73 62 88 51 88 34"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    />

    <path
      d="M88 34 L76 38 M88 34 L84 46"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    />

    <ellipse
      cx="22"
      cy="8"
      rx="5"
      ry="9"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    />

    <ellipse
      cx="48"
      cy="15"
      rx="4"
      ry="7"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    />
  </svg>


  {/* Dotted curved arrow on right */}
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
      d="M50 147 L61 135 M50 147 L66 146"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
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


  {/* Sparkles */}
  <span className={`${styles.doodleSparkle} ${styles.sparkleOne}`}>
    ✦
  </span>

  <span className={`${styles.doodleSparkle} ${styles.sparkleTwo}`}>
    ✧
  </span>

  <span className={`${styles.doodleSparkle} ${styles.sparkleThree}`}>
    ✦
  </span>


  {/* Tiny decorative dots */}
  <span className={`${styles.doodleDot} ${styles.dotOne}`} />
  <span className={`${styles.doodleDot} ${styles.dotTwo}`} />
  <span className={`${styles.doodleDot} ${styles.dotThree}`} />
  <span className={`${styles.doodleDot} ${styles.dotFour}`} />

</div>

          <div className={styles.seal}>
  <span className={`${styles.sealRay} ${styles.ray1}`} />
  <span className={`${styles.sealRay} ${styles.ray2}`} />
  <span className={`${styles.sealRay} ${styles.ray3}`} />
  <span className={`${styles.sealRay} ${styles.ray4}`} />
  <span className={`${styles.sealRay} ${styles.ray5}`} />
<span className={`${styles.sealRay} ${styles.ray6}`} />
<span className={`${styles.sealRay} ${styles.ray7}`} />
<span className={`${styles.sealRay} ${styles.ray8}`} />

  <div className={styles.sealInner}>
    <span>Baked</span>

    <HeartIcon
      filled={true}
      className={styles.sealIcon}
    />

    <span>With Love</span>
  </div>
</div>
        </div>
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
    </section>
  );
}