import { Great_Vibes, Playball, Playfair_Display, Poppins } from "next/font/google";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { ACTIVE_THEME, THEME_STORAGE_KEY } from "@/lib/theme/themes";
import ThemeAttribute from "@/components/theme/ThemeAttribute";
import "./globals.css";
import ThemeBootScript from "@/components/theme/ThemeBootScript";
import Snow from "@/components/effects/Snow/Snow";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "900"],
  variable: "--font-playfair",
});

const playball = Playball({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-playball",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-poppins",
  display: "swap",
});

const christmasScript = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-christmas-script",
  display: "swap",
});

const oatmilk = localFont({
  src: "../public/font/Silver Pen.otf",
  variable: "--font-oatmilk",
  display: "swap",
});

const themeBoot = `(function(){try{var t=localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});if(t==="bakery"||t==="christmas")document.documentElement.setAttribute("data-theme",t);}catch(e){}})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-theme={ACTIVE_THEME}
      suppressHydrationWarning
      className={`${playfair.variable} ${playball.variable} ${poppins.variable} ${christmasScript.variable} ${oatmilk.variable}`}
    >
      <body>
         
  <ThemeBootScript />
  <ThemeAttribute /><Snow />
  {children}
</body>
    </html>
  );
}
