"use client";

import { useEffect, useState } from "react";
import {
  ACTIVE_THEME,
  THEME_STORAGE_KEY,
  isThemeId,
  themeList,
  type ThemeId,
} from "@/lib/theme/themes";
import styles from "./ThemePicker.module.css";

function applyTheme(theme: ThemeId) {
  document.documentElement.dataset.theme = theme;
}

export default function ThemePicker() {
  const [theme, setTheme] = useState<ThemeId>(ACTIVE_THEME);
  const [usingPreview, setUsingPreview] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    if (isThemeId(stored)) {
      setTheme(stored);
      setUsingPreview(true);
      applyTheme(stored);
    }
  }, []);

  function choose(next: ThemeId) {
    setTheme(next);
    setUsingPreview(true);
    localStorage.setItem(THEME_STORAGE_KEY, next);
    applyTheme(next);
  }

  function useSiteDefault() {
    localStorage.removeItem(THEME_STORAGE_KEY);
    setTheme(ACTIVE_THEME);
    setUsingPreview(false);
    applyTheme(ACTIVE_THEME);
  }

  return (
    <section className={styles.panel}>
      <div className={styles.choices}>
        {themeList.map((item) => {
          const selected = item.id === theme;
          return (
            <button
              key={item.id}
              type="button"
              className={selected ? styles.choiceSelected : styles.choice}
              aria-pressed={selected}
              onClick={() => choose(item.id)}
            >
              <span className={styles.swatches} data-theme-preview={item.id}>
                <span />
                <span />
                <span />
              </span>
              <span>
                <strong>{item.label}</strong>
                <span className={styles.description}>{item.description}</span>
              </span>
            </button>
          );
        })}
      </div>

      <p className={styles.note}>
        {usingPreview
          ? "This browser is previewing a theme. Other visitors still see the site default until you change it in lib/theme/themes.ts."
          : `This browser is using the site default (${themesLabel(ACTIVE_THEME)}).`}
      </p>

      <button type="button" className={styles.reset} onClick={useSiteDefault}>
        Use site default
      </button>
    </section>
  );
}

function themesLabel(id: ThemeId) {
  return id === "christmas" ? "Christmas" : "Bakery";
}
