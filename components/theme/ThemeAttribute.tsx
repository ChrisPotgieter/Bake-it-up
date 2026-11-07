"use client";

import { useEffect } from "react";
import { ACTIVE_THEME, THEME_STORAGE_KEY, isThemeId } from "@/lib/theme/themes";

/** Re-applies the saved preview after hydration so it survives the server default. */
export default function ThemeAttribute() {
  useEffect(() => {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    document.documentElement.dataset.theme = isThemeId(stored) ? stored : ACTIVE_THEME;
  }, []);

  return null;
}
