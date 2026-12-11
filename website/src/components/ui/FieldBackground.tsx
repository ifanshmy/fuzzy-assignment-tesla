"use client";
import { useEffect, useRef } from "react";
import { theme } from "@/lib/theme";

/**
 * Interactive background: animated contour lines of a soft "membership" field.
 * The pointer raises a hill in the field, so the contours bend around it.
 * Runs at ~30 fps, pauses when the tab is hidden, draws one still frame under reduced motion.
 */
export function FieldBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lineColor = "#2a2f36", accent = "#6ee7cf";
    const readColors = () => {
      const styles = getComputedStyle(document.documentElement);
      lineColor = styles.getPropertyValue("--line-strong").trim() || lineColor;
      accent = styles.getPropertyValue("--accent").trim() || accent;
    };
    readColors();
    const unsubTheme = theme.subscribe(() => { readColors(); if (reduce) draw(0); });

    let w = 0, h = 0, dpr = 1, raf = 0, last = 0;
    const cell = 22;
    const levels = [0.2, 0.32, 0.44, 0.56, 0.68, 0.8];
    const target = { x: -9999, y: -9999 };
    const p = { x: -9999, y: -9999 };
    let cols = 0, rows = 0;
    let grid = new Float32Array(0);

    const resize = () => {
      dpr = Math.min(devicePixelRatio || 1, 1.5);
      w = innerWidth;
      h = innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      cols = Math.ceil(w / cell) + 1;
      rows = Math.ceil(h / cell) + 1;
      grid = new Float32Array(cols * rows);
    };

    const field = (x: number, y: number, t: number) => {
      const a = Math.sin(x * 0.0032 + t * 0.12) * Math.cos(y * 0.0041 - t * 0.09);
      const b = Math.sin((x + y) * 0.0021 + t * 0.07);
      const dx = x - p.x, dy = y - p.y;
      const hill = Math.exp(-(dx * dx + dy * dy) / (2 * 170 * 170));
      return 0.5 + 0.28 * a + 0.16 * b + 0.42 * hill;
    };

    const draw = (time: number) => {
      const t = time / 1000;
      p.x += (target.x - p.x) * 0.08;
      p.y += (target.y - p.y) * 0.08;
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) grid[j * cols + i] = field(i * cell, j * cell, t);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 1;

      levels.forEach((lv, li) => {
        ctx.beginPath();
        for (let j = 0; j < rows - 1; j++) {
          for (let i = 0; i < cols - 1; i++) {
            const a = grid[j * cols + i], b = grid[j * cols + i + 1];
            const c = grid[(j + 1) * cols + i + 1], d = grid[(j + 1) * cols + i];
            const idx = (a > lv ? 8 : 0) | (b > lv ? 4 : 0) | (c > lv ? 2 : 0) | (d > lv ? 1 : 0);
            if (idx === 0 || idx === 15) continue;
            const x = i * cell, y = j * cell;
            const top = [x + cell * ((lv - a) / (b - a)), y] as const;
            const right = [x + cell, y + cell * ((lv - b) / (c - b))] as const;
            const bottom = [x + cell * ((lv - d) / (c - d)), y + cell] as const;
            const left = [x, y + cell * ((lv - a) / (d - a))] as const;
            const seg = (p1: readonly [number, number], p2: readonly [number, number]) => { ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); };
            switch (idx) {
              case 1: case 14: seg(left, bottom); break;
              case 2: case 13: seg(bottom, right); break;
              case 3: case 12: seg(left, right); break;
              case 4: case 11: seg(top, right); break;
              case 6: case 9: seg(top, bottom); break;
              case 7: case 8: seg(left, top); break;
              case 5: seg(left, top); seg(bottom, right); break;
              case 10: seg(top, right); seg(left, bottom); break;
            }
          }
        }
        const top = li === levels.length - 1;
        ctx.strokeStyle = top ? accent : lineColor;
        ctx.globalAlpha = top ? 0.35 : 0.55;
        ctx.stroke();
      });
      ctx.globalAlpha = 1;
    };

    const loop = (time: number) => {
      raf = requestAnimationFrame(loop);
      if (time - last < 33) return;
      last = time;
      draw(time);
    };

    const onMove = (e: PointerEvent) => { target.x = e.clientX; target.y = e.clientY; };
    const onLeave = () => { target.x = -9999; target.y = -9999; };
    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden && !reduce) raf = requestAnimationFrame(loop);
    };

    resize();
    if (reduce) draw(0);
    else raf = requestAnimationFrame(loop);
    addEventListener("resize", resize);
    addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      unsubTheme();
      cancelAnimationFrame(raf);
      removeEventListener("resize", resize);
      removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 -z-10" />;
}
