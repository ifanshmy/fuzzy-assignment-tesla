"use client";
import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { spring, stagger } from "./presets";

type Props = { text: string; delay?: number; once?: boolean; className?: string; accentLast?: boolean };

/** Word-by-word rise. Screen readers get the plain sentence. */
export function SplitText({ text, delay = 0, once = true, className = "", accentLast = false }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once, margin: "0px 0px -15% 0px" });
  const reduce = useReducedMotion();
  const words = text.split(" ");
  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden className="flex flex-wrap gap-x-[0.25em]">
        {words.map((w, i) => (
          <motion.span
            key={i}
            className={`inline-block ${accentLast && i === words.length - 1 ? "text-accent" : ""}`}
            initial={{ opacity: 0, y: reduce ? 0 : "0.4em", filter: reduce ? "none" : "blur(6px)" }}
            animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined}
            transition={{ ...spring.reveal, delay: delay + i * stagger.word }}
          >
            {w}
          </motion.span>
        ))}
      </span>
    </span>
  );
}
