import Hero from "@/components/sections/Hero/Hero";
import Contact from "@/components/sections/Contact/Contact";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
      <Hero />
      <Contact />
    </main>
  );
}
