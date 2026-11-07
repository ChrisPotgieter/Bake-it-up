import styles from "./PromiseBar.module.css";
import FeatureItem from "@/components/ui/FeatureItem/FeatureItem";
import { TruckIcon, CalendarIcon, SparkleIcon } from "@/components/ui/Icons/Icons";

const PROMISES = [
  { icon: <TruckIcon />, title: "Fast & Reliable Delivery", subtitle: "Straight to your door" },
  { icon: <CalendarIcon />, title: "Perfect for Any Occasion", subtitle: "Gifts, events & more" },
  { icon: <SparkleIcon />, title: "Small Batches", subtitle: "Big on flavour" },
];

export default function PromiseBar() {
  return (
    <section className={styles.wrap}>
      <div className={styles.bar}>
        <ul className={styles.list}>
          {PROMISES.map((p) => (
            <li key={p.title} className={styles.item}>
              <FeatureItem icon={p.icon} title={p.title} subtitle={p.subtitle} tone="pill" />
            </li>
          ))}
        </ul>
        <p className={styles.tagline}>
          Bake it up
          <br />
          Share the love <span aria-hidden="true">♡</span>
        </p>
      </div>
    </section>
  );
}
