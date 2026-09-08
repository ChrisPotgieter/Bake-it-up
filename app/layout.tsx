import {
  Playfair_Display,
  Playball,
  Poppins,
  Alex_Brush,
  Allura,
  Great_Vibes,
  Dancing_Script,
  Parisienne,
  Sacramento,
  Petit_Formal_Script,
  Tangerine,
} from "next/font/google";
import "./globals.css";
import type { ReactNode } from "react";
import localFont from "next/font/local";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400","900"],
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

const alexBrush = Alex_Brush({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-alexBrush",
});

const oatmilk = localFont({
  src: "../public/font/Silver Pen.otf",
  variable: "--font-oatmilk",
  display: "swap",
});

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${playball.variable} ${poppins.variable} ${alexBrush.variable} ${oatmilk.variable}`}>
      <body>{children}</body>
    </html>
  );
}