"use client";
import { shapePoints, STEER } from "@/lib/fis";
import { useFis } from "@/lib/useFis";

const COLORS = ["var(--set-1)", "var(--set-2)", "var(--set-3)"];
const W = 640, H = 300, L = 34, R = 14, T = 30, B = 32;
const sx = (x: number) => L + (x / 45) * (W - L - R);
const sy = (m: number) => T + (1 - m) * (H - T - B);

/** Aggregated output set with the crisp value of each defuzzification method. */
export function OutputChart() {
  const { r } = useFis();
  let area = `${sx(0)},${sy(0)}`;
  for (let i = 0; i < r.xs.length; i += 10) area += ` ${sx(r.xs[i])},${sy(r.agg[i])}`;
  area += ` ${sx(45)},${sy(r.agg[r.agg.length - 1])} ${sx(45)},${sy(0)}`;
  const peak = Math.max(...r.agg);

  const marker = (x: number, label: string, color: string, y: number, dash?: string, bold = false, left = false) => (
    <g style={{ transition: "transform 120ms" }}>
      <line x1={sx(x)} x2={sx(x)} y1={sy(0)} y2={sy(1.06)} stroke={color} strokeWidth={bold ? 2 : 1.2} strokeDasharray={dash} />
      <text x={sx(x) + (left ? -6 : 6)} y={sy(y)} textAnchor={left ? "end" : "start"} className={`font-mono ${bold ? "text-[13px]" : "text-[11px]"}`} fill={color}>{label}</text>
    </g>
  );

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img"
      aria-label={`Aggregated output. Centre of gravity ${r.cog.toFixed(2)} degrees`}>
      {[0, 0.5, 1].map((m) => (
        <g key={m}>
          <line x1={L} x2={W - R} y1={sy(m)} y2={sy(m)} stroke="var(--line)" />
          <text x={L - 8} y={sy(m) + 3} textAnchor="end" className="fill-muted font-mono text-[10px]">{m}</text>
        </g>
      ))}
      {[0, 5, 10, 15, 20, 25, 30, 35, 40, 45].map((t) => (
        <text key={t} x={sx(t)} y={H - 10} textAnchor="middle" className="fill-muted font-mono text-[10px]">{t}°</text>
      ))}
      {STEER.sets.map((s, i) => (
        <polyline key={s.name} points={shapePoints(s.shape, 0, 45).map(([x, m]) => `${sx(x)},${sy(m)}`).join(" ")}
          fill="none" stroke={COLORS[i]} strokeDasharray="4 4" strokeWidth={1.2} opacity={0.55} />
      ))}
      <polygon points={area} fill="var(--foreground)" opacity={0.12} />
      <polygon points={area} fill="none" stroke="var(--foreground)" strokeWidth={1.75} strokeLinejoin="round" />
      {r.lom - r.fom > 0.5 && (
        <g>
          <line x1={sx(r.fom)} x2={sx(r.lom)} y1={sy(peak) - 8} y2={sy(peak) - 8} stroke="var(--soft)" strokeWidth={1} />
          <line x1={sx(r.fom)} x2={sx(r.fom)} y1={sy(peak) - 12} y2={sy(peak) - 4} stroke="var(--soft)" />
          <line x1={sx(r.lom)} x2={sx(r.lom)} y1={sy(peak) - 12} y2={sy(peak) - 4} stroke="var(--soft)" />
        </g>
      )}
      {marker(r.mom, `MOM ${r.mom.toFixed(1)}°`, "var(--soft)", 0.62, "2 3", false, r.mom <= r.cog)}
      {marker(r.wa, `WA ${r.wa.toFixed(2)}°`, "var(--set-2)", 0.8, "6 3")}
      {marker(r.cog, `COG ${r.cog.toFixed(2)}°`, "var(--accent)", 0.98, undefined, true)}
    </svg>
  );
}
