"use client";
import { useState } from "react";
import { useFis } from "@/lib/useFis";

/**
 * Interactive FIS signal-flow diagram: two sensor inputs -> Fuzzifier ->
 * three parallel Mamdani rule lanes -> COG Defuzzifier -> steering output.
 * Includes a pause control for continuous signal motion (accessibility rule).
 */
export function PipelineDiagram() {
  const { d, v, r } = useFis();
  const [paused, setPaused] = useState(false);

  const activeRules = r.alphas.filter((a) => a > 0).length;

  return (
    <div
      className={`min-w-0 rounded-md border border-line bg-background p-5 sm:p-6 ${paused ? "signal-paused" : ""}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
        <div>
          <p className="font-mono text-eyebrow uppercase text-accent">Live signal pipeline</p>
          <p className="mt-0.5 text-sm text-soft">
            {activeRules} of 9 rules firing · output {r.cog.toFixed(2)}°
          </p>
        </div>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          className="inline-flex min-h-11 items-center gap-2 rounded-md border border-line px-3 font-mono text-xs uppercase tracking-[0.06em] text-soft transition-colors hover:border-line-strong hover:bg-surface-2 hover:text-foreground active:scale-[0.98]"
        >
          <span aria-hidden>{paused ? "▶" : "❚❚"}</span>
          <span>{paused ? "Resume pulses" : "Pause pulses"}</span>
        </button>
      </div>

      <div className="mt-5 overflow-x-auto">
        <svg
          viewBox="0 0 760 220"
          className="h-auto w-full min-w-[540px]"
          role="img"
          aria-label={`Fuzzy inference signal pipeline: distance ${d.toFixed(1)} metres and speed ${v} kilometres per hour processed through ${activeRules} active rules to ${r.cog.toFixed(2)} degrees steering`}
        >
          {/* Base signal tracks */}
          <g fill="none" stroke="var(--line-strong)" strokeWidth="1.5">
            {/* Inputs to Fuzzifier */}
            <path d="M 142 64 C 176 64, 176 110, 210 110" />
            <path d="M 142 156 C 176 156, 176 110, 210 110" />
            {/* Fuzzifier to 3 parallel consequent lanes */}
            <path d="M 332 110 C 366 110, 366 48, 400 48" />
            <path d="M 332 110 L 400 110" />
            <path d="M 332 110 C 366 110, 366 172, 400 172" />
            {/* 3 lanes to COG Defuzzifier */}
            <path d="M 526 48 C 560 48, 560 110, 594 110" />
            <path d="M 526 110 L 594 110" />
            <path d="M 526 172 C 560 172, 560 110, 594 110" />
          </g>

          {/* Animated signal pulses */}
          <g fill="none" strokeWidth="2" strokeLinecap="round">
            <path d="M 142 64 C 176 64, 176 110, 210 110" stroke="var(--set-1)" className="signal-flow" />
            <path d="M 142 156 C 176 156, 176 110, 210 110" stroke="var(--set-2)" className="signal-flow" />

            <path
              d="M 332 110 C 366 110, 366 48, 400 48"
              stroke="var(--set-1)"
              opacity={r.strengths.Small > 0 ? 1 : 0.18}
              className="signal-flow"
            />
            <path
              d="M 332 110 L 400 110"
              stroke="var(--set-2)"
              opacity={r.strengths.Moderate > 0 ? 1 : 0.18}
              className="signal-flow"
            />
            <path
              d="M 332 110 C 366 110, 366 172, 400 172"
              stroke="var(--set-3)"
              opacity={r.strengths.Sharp > 0 ? 1 : 0.18}
              className="signal-flow"
            />

            <path
              d="M 526 48 C 560 48, 560 110, 594 110"
              stroke="var(--set-1)"
              opacity={r.strengths.Small > 0 ? 1 : 0.18}
              className="signal-flow"
            />
            <path
              d="M 526 110 L 594 110"
              stroke="var(--set-2)"
              opacity={r.strengths.Moderate > 0 ? 1 : 0.18}
              className="signal-flow"
            />
            <path
              d="M 526 172 C 560 172, 560 110, 594 110"
              stroke="var(--set-3)"
              opacity={r.strengths.Sharp > 0 ? 1 : 0.18}
              className="signal-flow"
            />
          </g>

          {/* Input 1: Distance */}
          <g transform="translate(12, 34)">
            <rect width="130" height="60" rx="6" fill="var(--surface)" stroke="var(--line-strong)" />
            <text x="12" y="22" className="fill-muted font-mono text-[10px] uppercase">DISTANCE d</text>
            <text x="12" y="45" className="fill-foreground font-mono text-[16px] font-medium">{d.toFixed(1)} m</text>
          </g>

          {/* Input 2: Speed */}
          <g transform="translate(12, 126)">
            <rect width="130" height="60" rx="6" fill="var(--surface)" stroke="var(--line-strong)" />
            <text x="12" y="22" className="fill-muted font-mono text-[10px] uppercase">SPEED v</text>
            <text x="12" y="45" className="fill-foreground font-mono text-[16px] font-medium">{v} km/h</text>
          </g>

          {/* Processor: Fuzzifier & Rule Hub */}
          <g transform="translate(210, 68)">
            <rect width="122" height="84" rx="6" fill="var(--surface-2)" stroke="var(--accent)" strokeWidth="1.5" />
            <text x="61" y="34" textAnchor="middle" className="fill-accent font-mono text-[10px] uppercase">FUZZIFIER</text>
            <text x="61" y="54" textAnchor="middle" className="fill-foreground font-mono text-[12px] font-medium">9 Rules</text>
            <text x="61" y="70" textAnchor="middle" className="fill-muted font-mono text-[10px]">{activeRules} active</text>
          </g>

          {/* Three parallel lanes: Small, Moderate, Sharp */}
          {[
            { name: "Small", y: 24, color: "var(--set-1)", val: r.strengths.Small },
            { name: "Moderate", y: 86, color: "var(--set-2)", val: r.strengths.Moderate },
            { name: "Sharp", y: 148, color: "var(--set-3)", val: r.strengths.Sharp },
          ].map((lane) => (
            <g key={lane.name} transform={`translate(400, ${lane.y})`}>
              <rect
                width="126"
                height="48"
                rx="6"
                fill="var(--surface)"
                stroke={lane.val > 0 ? lane.color : "var(--line)"}
                strokeWidth={lane.val > 0 ? 1.5 : 1}
              />
              <circle cx="16" cy="24" r="4" fill={lane.color} opacity={lane.val > 0 ? 1 : 0.35} />
              <text x="28" y="21" className="fill-soft font-mono text-[10px] uppercase">{lane.name}</text>
              <text x="28" y="37" className="fill-foreground font-mono text-[12px]">α = {lane.val.toFixed(2)}</text>
            </g>
          ))}

          {/* Output: COG Defuzzifier */}
          <g transform="translate(594, 68)">
            <rect width="154" height="84" rx="6" fill="var(--surface-2)" stroke="var(--foreground)" strokeWidth="1.5" />
            <text x="77" y="28" textAnchor="middle" className="fill-muted font-mono text-[10px] uppercase">COG OUTPUT z</text>
            <text x="77" y="56" textAnchor="middle" className="fill-accent font-mono text-[22px] font-medium">
              {r.cog.toFixed(2)}°
            </text>
            <text x="77" y="72" textAnchor="middle" className="fill-muted font-mono text-[10px]">0° – 45° range</text>
          </g>
        </svg>
      </div>
    </div>
  );
}
