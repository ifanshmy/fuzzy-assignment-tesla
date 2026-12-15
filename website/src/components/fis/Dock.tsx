"use client";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { dock } from "@/content/site";
import { DIST, SPEED } from "@/lib/fis";
import { sound } from "@/lib/sound";
import { EXAMPLE, useFis } from "@/lib/useFis";
import { spring } from "../motion/presets";

function Slider({
  label,
  unit,
  min,
  max,
  step,
  value,
  onChange,
}: {
  label: string;
  unit: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (v: number) => void;
}) {
  const id = `dock-${label.replace(/\W+/g, "-").toLowerCase()}`;
  return (
    <div className="grid min-w-0 flex-1 gap-0.5">
      <div className="flex items-baseline justify-between gap-2">
        <label htmlFor={id} className="font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-muted">
          {label}
        </label>
        <output htmlFor={id} className="font-mono text-sm font-medium tabular-nums text-foreground">
          {value.toFixed(step < 1 ? 1 : 0)} {unit}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(+e.target.value)}
        className="fis-range w-full"
        style={{ "--fill": `${((value - min) / (max - min)) * 100}%` } as React.CSSProperties}
      />
    </div>
  );
}

/** Sticky control dock: the shared inputs for every chart on the page. */
export function Dock() {
  const { d, v, setD, setV, set, r } = useFis();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    const end = document.getElementById("end");
    if (!hero) return;
    let pastHero = false, atEnd = false;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.target === hero) pastHero = !e.isIntersecting;
        }
        setShow(pastHero && !atEnd);
      },
      { rootMargin: "0px 0px -35% 0px" },
    );
    io.observe(hero);
    const io2 = new IntersectionObserver(([e]) => {
      atEnd = e.isIntersecting;
      setShow(pastHero && !atEnd);
    });
    if (end) io2.observe(end);
    return () => {
      io.disconnect();
      io2.disconnect();
    };
  }, []);

  const isExample = d === EXAMPLE.d && v === EXAMPLE.v;

  return (
    <AnimatePresence>
      {show && (
        <motion.aside
          aria-label="FIS inputs"
          initial={{ y: "120%" }}
          animate={{ y: 0 }}
          exit={{ y: "120%" }}
          transition={spring.item}
          className="fixed inset-x-3 bottom-3 z-40 mx-auto max-w-[54rem] rounded-md border border-line-strong bg-surface/95 px-4 py-3 shadow-2xl backdrop-blur-md sm:px-5"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
            <div className="flex flex-1 gap-4 sm:gap-5">
              <Slider
                label="Distance"
                unit={DIST.unit}
                min={0}
                max={50}
                step={0.5}
                value={d}
                onChange={(x) => {
                  setD(x);
                  sound.slide(r.cog);
                }}
              />
              <Slider
                label="Speed"
                unit={SPEED.unit}
                min={0}
                max={120}
                step={1}
                value={v}
                onChange={(x) => {
                  setV(x);
                  sound.slide(r.cog);
                }}
              />
            </div>
            <div className="flex items-center justify-between gap-4 border-t border-line pt-2.5 sm:justify-end sm:border-t-0 sm:border-l sm:pt-0 sm:pl-5">
              <div className="text-left sm:text-right">
                <p className="font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-muted">{dock.output}</p>
                <p
                  className="font-mono text-[1.5rem] font-medium leading-none tracking-[-0.03em] tabular-nums text-accent"
                  aria-live="polite"
                >
                  {r.cog.toFixed(2)}°
                </p>
              </div>
              <button
                type="button"
                disabled={isExample}
                onClick={() => {
                  set(EXAMPLE.d, EXAMPLE.v);
                  sound.click();
                }}
                onPointerEnter={() => sound.hover()}
                aria-label={dock.resetLabel}
                className="inline-flex min-h-11 items-center rounded-md border border-line-strong px-3 font-mono text-xs uppercase tracking-[0.06em] text-soft transition-colors duration-150 hover:border-foreground hover:bg-surface-2 hover:text-foreground active:scale-[0.98] disabled:opacity-40"
              >
                ↺ {dock.reset}
              </button>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
