"use client";
import { useRef, useState } from "react";
import { sound } from "@/lib/sound";

const GLYPHS = "µα∑∫01<>/·°";

/** Text that scrambles into fuzzy symbols on hover, then resolves left to right. */
export function ScrambleText({ text, className = "" }: { text: string; className?: string }) {
  const [out, setOut] = useState(text);
  const running = useRef(false);

  const run = () => {
    if (running.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    running.current = true;
    const start = performance.now();
    const dur = 420;
    const tick = (now: number) => {
      const k = Math.min(1, (now - start) / dur);
      const fixed = Math.floor(k * text.length);
      setOut(
        text
          .split("")
          .map((ch, i) => (i < fixed || ch === " " ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join(""),
      );
      if (Math.random() < 0.35) sound.letter();
      if (k < 1) requestAnimationFrame(tick);
      else {
        setOut(text);
        running.current = false;
      }
    };
    requestAnimationFrame(tick);
  };

  return (
    <span className={className} onPointerEnter={run}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>{out}</span>
    </span>
  );
}
