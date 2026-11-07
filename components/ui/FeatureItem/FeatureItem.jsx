import styles from "./FeatureItem.module.css";

/**
 * Icon + two-line label. Reused for the hero trust row and the bottom promise bar.
 * tone: "plain" (soft cream circle) | "pill" (white circle, for use on tinted backgrounds)
 */
export default function FeatureItem({ icon, title, subtitle, tone = "plain" }) {
  return (
    <div className={styles.feature}>
      <span className={`${styles.iconWrap} ${tone === "pill" ? styles.pillTone : ""}`}>
        {icon}
      </span>
      <span className={styles.text}>
        <strong>{title}</strong>
        <span>{subtitle}</span>
      </span>
    </div>
  );
}