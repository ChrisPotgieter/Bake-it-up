
"use client";

import { useEffect, useState } from "react";
import { ACTIVE_THEME, isThemeId, type ThemeId } from "@/lib/theme/themes"; 

export function useThemeId(): ThemeId {
  const [themeId, setThemeId] = useState<ThemeId>(ACTIVE_THEME);

  useEffect(() => {
    const root = document.documentElement;
    const read = () => {
      const value = root.getAttribute("data-theme");
      setThemeId(isThemeId(value) ? value : ACTIVE_THEME);
    };

    read();
    const observer = new MutationObserver(read);
    observer.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
  }, []);

  return themeId;
}