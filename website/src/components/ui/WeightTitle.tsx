"use client";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import { spring } from "../motion/presets";

/**
 * Hero headline. Letters rise in word by word, then respond to the pointer:
 * the closer the cursor, the heavier the letter (Geist is a variable font),
 * a literal picture of "degree of membership".
 */
export function WeightTitle({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce || matchMedia("(hover: none)").matches) return;
    const chars = Array.from(el.querySelectorAll<HTMLSpanElement>("[data-ch]"));
    let centres: { x: number; y: number }[] = [];
    let raf = 0;
    const pointer = { x: -9999, y: -9999 };
    const weights = chars.map(() => 600);

    const measure = () => {
      centres = chars.map((c) => {
        const r = c.getBoundingClientRect();
        return { x: r.left + r.width / 2 + scrollX, y: r.top + r.height / 2 + scrollY };
      });
    };
    const frame = () => {
      let moving = false;
      chars.forEach((c, i) => {
        const dx = pointer.x - centres[i].x, dy = pointer.y - centres[i].y;
        const m = Math.exp(-(dx * dx + dy * dy) / (2 * 110 * 110)); // gaussian membership
        const target = 380 + m * 520;
        weights[i] += (target - weights[i]) * 0.18;
        if (Math.abs(target - weights[i]) > 1) moving = true;
        c.style.fontWeight = String(Math.round(weights[i]));
      });
      raf = moving ? requestAnimationFrame(frame) : 0;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
    const onMove = (e: PointerEvent) => { pointer.x = e.pageX; pointer.y = e.pageY; kick(); };
    const onLeave = () => { pointer.x = -9999; pointer.y = -9999; kick(); };

    const t = setTimeout(() => { measure(); kick(); }, 1200);
    addEventListener("resize", measure);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      clearTimeout(t);
      cancelAnimationFrame(raf);
      removeEventListener("resize", measure);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [reduce]);

  const words = text.split(" ");
  return (
    <h1 ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden className="flex flex-wrap gap-x-[0.24em]">
        {words.map((w, wi) => (
          <motion.span
            key={wi}
            className="inline-block whitespace-nowrap"
            initial={{ opacity: 0, y: reduce ? 0 : "0.45em", filter: reduce ? "none" : "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ ...spring.reveal, delay: 0.15 + wi * 0.08 }}
          >
            {[...w].map((ch, ci) => (
              <span key={ci} data-ch className={`inline-block ${wi === words.length - 1 && ci === w.length - 1 ? "text-accent" : ""}`} style={{ fontWeight: 600 }}>
                {ch}
              </span>
            ))}
          </motion.span>
        ))}
      </span>
    </h1>
  );
}
