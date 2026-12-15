"use client";
import { useEffect, useMemo, useRef, useSyncExternalStore } from "react";
import { theme } from "@/lib/theme";
import { surface } from "@/lib/fis";
import { sound } from "@/lib/sound";
import { useFis } from "@/lib/useFis";

function ramp(t: number, stops: [number, number, number][]) {
  const s = Math.min(stops.length - 1.0001, Math.max(0, t * (stops.length - 1)));
  const i = Math.floor(s), f = s - i;
  return stops[i].map((c, k) => Math.round(c + (stops[i + 1][k] - c) * f));
}
const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) as [number, number, number];

/** Heatmap of the control surface. Click or drag to set distance and speed. */
export function SurfaceMap() {
  const { d, v, set, r } = useFis();
  const canvas = useRef<HTMLCanvasElement>(null);
  const dragging = useRef(false);
  const mode = useSyncExternalStore(theme.subscribe, theme.get, () => "dark" as const);
  const s = useMemo(() => surface(51, 61), []);
  const range = useMemo(() => {
    const flat = s.z.flat();
    return [Math.min(...flat), Math.max(...flat)] as const;
  }, [s]);

  useEffect(() => {
    const [lo, hi] = range;
    const css = getComputedStyle(document.documentElement);
    const read = (n: string, f: string) => {
      const val = css.getPropertyValue(n).trim();
      return hex(val.startsWith("#") ? val : f);
    };
    const stops = [
      read("--heat-0", "#2e3136"),
      read("--heat-1", "#7aa6d8"),
      read("--heat-2", "#D3AD7F"),
      read("--heat-3", "#EAEBE6"),
    ];
    const c = canvas.current!;
    c.width = 51;
    c.height = 61;
    const ctx = c.getContext("2d")!;
    const img = ctx.createImageData(51, 61);
    s.z.forEach((row, j) =>
      row.forEach((z, i) => {
        const [R, G, B] = ramp((z - lo) / (hi - lo), stops);
        const k = ((60 - j) * 51 + i) * 4;
        img.data[k] = R;
        img.data[k + 1] = G;
        img.data[k + 2] = B;
        img.data[k + 3] = 255;
      }),
    );
    ctx.putImageData(img, 0, 0);
  }, [s, range, mode]);

  const pick = (e: React.PointerEvent<HTMLDivElement>) => {
    const b = e.currentTarget.getBoundingClientRect();
    const fx = Math.min(1, Math.max(0, (e.clientX - b.left) / b.width));
    const fy = Math.min(1, Math.max(0, (e.clientY - b.top) / b.height));
    set(Math.round(fx * 100) / 2, Math.round((1 - fy) * 120));
    sound.slide(r.cog);
  };

  return (
    <div className="rounded-md border border-line bg-surface p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3 font-mono text-eyebrow uppercase text-muted">
        <span>x: distance (m) · y: speed (km/h)</span>
        <span className="flex items-center gap-2">
          {range[0].toFixed(0)}°
          <span
            aria-hidden
            className="h-1.5 w-24 rounded-full"
            style={{ background: "linear-gradient(to right, var(--heat-0), var(--heat-1), var(--heat-2), var(--heat-3))" }}
          />
          {range[1].toFixed(1)}°
        </span>
      </div>

      <div className="grid grid-cols-[2.25rem_1fr] gap-2">
        <div className="relative font-mono text-[0.6875rem] text-muted">
          {[120, 90, 60, 30, 0].map((t) => (
            <span key={t} className="absolute right-1 -translate-y-1/2" style={{ top: `${(1 - t / 120) * 100}%` }}>
              {t}
            </span>
          ))}
        </div>
        <div
          className="relative aspect-[5/4] cursor-crosshair touch-none overflow-hidden rounded-sm border border-line"
          onPointerDown={(e) => {
            dragging.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            pick(e);
          }}
          onPointerMove={(e) => dragging.current && pick(e)}
          onPointerUp={() => (dragging.current = false)}
          role="img"
          aria-label={`Control surface heatmap. Current point ${d} m, ${v} km/h gives ${r.cog.toFixed(2)} degrees`}
        >
          <canvas
            ref={canvas}
            aria-hidden
            className="absolute inset-0 h-full w-full [image-rendering:auto]"
            style={{ filter: "blur(0.4px)" }}
          />
          <div aria-hidden className="absolute inset-y-0 w-px bg-foreground/80" style={{ left: `${(d / 50) * 100}%` }} />
          <div aria-hidden className="absolute inset-x-0 h-px bg-foreground/80" style={{ top: `${(1 - v / 120) * 100}%` }} />
          <div
            aria-hidden
            className="absolute h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-background bg-foreground"
            style={{ left: `${(d / 50) * 100}%`, top: `${(1 - v / 120) * 100}%` }}
          />
          <span
            className="absolute rounded-sm border border-line-strong bg-background/90 px-2 py-1 font-mono text-xs font-medium tabular-nums text-foreground"
            style={{
              left: `min(calc(${(d / 50) * 100}% + 10px), calc(100% - 5.25rem))`,
              top: `max(calc(${(1 - v / 120) * 100}% - 34px), 6px)`,
            }}
          >
            {r.cog.toFixed(1)}°
          </span>
        </div>
        <span />
        <div className="relative h-5 font-mono text-[0.6875rem] text-muted">
          {[0, 10, 20, 30, 40, 50].map((t) => (
            <span key={t} className="absolute -translate-x-1/2" style={{ left: `${(t / 50) * 100}%` }}>
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
