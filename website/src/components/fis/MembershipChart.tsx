"use client";
import { shapePoints, type Variable } from "@/lib/fis";

const COLORS = ["var(--set-1)", "var(--set-2)", "var(--set-3)"];
const W = 360, H = 170, L = 28, R = 10, T = 14, B = 26;
const sx = (v: Variable, x: number) => L + ((x - v.min) / (v.max - v.min)) * (W - L - R);
const sy = (m: number) => T + (1 - m) * (H - T - B);

/** One linguistic variable: its three sets, and (optionally) the current input with its memberships. */
export function MembershipChart({ v, value, mus, ticks }:
  { v: Variable; value?: number; mus?: Record<string, number>; ticks: number[] }) {
  return (
    <figure className="grid gap-3">
      <figcaption className="flex items-baseline justify-between gap-4">
        <span className="text-sm text-soft">{v.label} <span className="text-muted">({v.unit})</span></span>
        {value !== undefined && <span className="font-mono text-sm tabular-nums text-foreground">{value.toFixed(v.key === "distance" ? 1 : 0)} {v.unit}</span>}
      </figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img"
        aria-label={`${v.label} membership functions${value !== undefined ? `, input ${value} ${v.unit}` : ""}`}>
        {[0, 0.5, 1].map((m) => (
          <g key={m}>
            <line x1={L} x2={W - R} y1={sy(m)} y2={sy(m)} stroke="var(--line)" strokeWidth={1} />
            <text x={L - 6} y={sy(m) + 3} textAnchor="end" className="fill-muted font-mono text-[9px]">{m}</text>
          </g>
        ))}
        {ticks.map((t) => (
          <text key={t} x={sx(v, t)} y={H - 8} textAnchor="middle" className="fill-muted font-mono text-[9px]">{t}</text>
        ))}
        {v.sets.map((s, i) => {
          const pts = shapePoints(s.shape, v.min, v.max);
          const line = pts.map(([x, m]) => `${sx(v, x)},${sy(m)}`).join(" ");
          const area = `${sx(v, v.min)},${sy(0)} ${line} ${sx(v, v.max)},${sy(0)}`;
          const active = mus ? mus[s.name] > 0 : true;
          return (
            <g key={s.name} style={{ opacity: active ? 1 : 0.35, transition: "opacity 200ms" }}>
              <polygon points={area} fill={COLORS[i]} opacity={0.07} />
              <polyline points={line} fill="none" stroke={COLORS[i]} strokeWidth={1.75} strokeLinejoin="round" />
            </g>
          );
        })}
        {value !== undefined && mus && (
          <g>
            <line x1={sx(v, value)} x2={sx(v, value)} y1={sy(1.05)} y2={sy(0)} stroke="var(--foreground)" strokeDasharray="3 3" strokeWidth={1} />
            {v.sets.map((s, i) =>
              mus[s.name] > 0 ? (
                <g key={s.name}>
                  <line x1={L} x2={sx(v, value)} y1={sy(mus[s.name])} y2={sy(mus[s.name])} stroke={COLORS[i]} strokeDasharray="2 3" strokeWidth={1} opacity={0.7} />
                  <circle cx={sx(v, value)} cy={sy(mus[s.name])} r={3.5} fill={COLORS[i]} stroke="var(--background)" strokeWidth={1.5} />
                </g>
              ) : null,
            )}
          </g>
        )}
      </svg>
      <ul className="flex flex-wrap gap-2">
        {v.sets.map((s, i) => (
          <li key={s.name}
            className={`flex items-center gap-2 rounded-full border border-line px-3 py-1 font-mono text-[0.75rem] tabular-nums transition-opacity duration-200 ${mus && mus[s.name] === 0 ? "opacity-40" : ""}`}>
            <span aria-hidden className="h-2 w-2 rounded-full" style={{ background: COLORS[i] }} />
            {s.name}
            {mus && <span className="text-foreground">{mus[s.name].toFixed(2)}</span>}
          </li>
        ))}
      </ul>
    </figure>
  );
}
