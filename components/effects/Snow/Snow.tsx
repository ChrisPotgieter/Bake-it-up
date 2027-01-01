"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { useThemeId } from "@/hooks/useThemeId";
import styles from "./Snow.module.css";

type Flake = { id: number; style: CSSProperties };

const rand = (min: number, max: number) => Math.random() * (max - min) + min;

// pulled from the site theme: burgundy, holly green, gold, blush
const COLORS = [
  "142, 43, 72",   // burgundy
  "31, 77, 54",    // deep green
  "201, 164, 92",  // gold
  "214, 130, 150", // blush pink
];

function createFlakes(count: number): Flake[] {
  return Array.from({ length: count }, (_, i) => {
    const size = Math.round(rand(3, 9));
    const color = COLORS[Math.floor(Math.random() * COLORS.length)];
    return {
      id: i,
      style: {
        "--left": `${(100 / count) * i}%`,
        "--size": `${size}px`,
        "--color": color,
        "--duration": `${rand(10, 30)}s`,
        "--delay": `${rand(0, 10)}s`,
        "--drift": `${rand(-40, 40)}px`,
      } as CSSProperties,
    };
  });
}

export default function Snow({ count = 100 }: { count?: number }) {
  const themeId = useThemeId();
  const [flakes, setFlakes] = useState<Flake[]>([]);

  useEffect(() => {
    if (themeId !== "christmas") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const frame = window.requestAnimationFrame(() => {
      setFlakes(createFlakes(count));
    });

    return () => window.cancelAnimationFrame(frame);
  }, [count, themeId]);

  if (themeId !== "christmas") return null;

  return (
    <div className={styles.snow} aria-hidden="true">
      {flakes.map((f) => (
        <span key={f.id} className={styles.flake} style={f.style} />
      ))}
    </div>
  );
}
