"use client";

import { THEME_STORAGE_KEY } from "@/lib/theme/themes";

const themeBoot = `(function(){try{var t=localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});if(t==="bakery"||t==="christmas")document.documentElement.setAttribute("data-theme",t);}catch(e){}})();`;

export default function ThemeBootScript() {
  return (
    <script
      suppressHydrationWarning
      type={typeof window === "undefined" ? undefined : "application/json"}
      dangerouslySetInnerHTML={{ __html: themeBoot }}
    />
  );
}