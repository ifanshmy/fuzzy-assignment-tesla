"use client";
import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { spring } from "./presets";

export function Reveal({ children, delay = 0, distance = "1rem", once = true, className = "" }:
  { children: React.ReactNode; delay?: number; distance?: string; once?: boolean; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once, margin: "0px 0px -12% 0px" });
  const reduce = useReducedMotion();
  const hidden = { opacity: 0, y: reduce ? 0 : distance };
  return (
    <motion.div ref={ref} className={className} initial={hidden}
      animate={inView ? { opacity: 1, y: 0 } : hidden}
      transition={{ ...spring.reveal, delay }}>
      {children}
    </motion.div>
  );
}
