import Link from "next/link";
import ThemePicker from "@/components/theme/ThemePicker";
import { ACTIVE_THEME, themes } from "@/lib/theme/themes";
import styles from "./admin.module.css";

export default function AdminPage() {
  const active = themes[ACTIVE_THEME];

  return (
    <main className={styles.page}>
      <p className={styles.eyebrow}>Admin</p>
      <h1>Site theme</h1>
      <p className={styles.lead}>
        The published default is <strong>{active.label}</strong>. Pick a theme
        here to preview it on this browser. Order management and sign-in can
        live on this page later.
      </p>
      <ThemePicker />
      <Link href="/" className={styles.back}>
        Back to the shop
      </Link>
    </main>
  );
}
