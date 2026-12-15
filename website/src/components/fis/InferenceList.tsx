"use client";
import { motion } from "motion/react";
import { inference } from "@/content/site";
import { mu, RULES, STEER } from "@/lib/fis";
import { useFis } from "@/lib/useFis";
import { spring } from "../motion/presets";

const W = 120, H = 36;
function Clip({ set, alpha }: { set: string; alpha: number }) {
  const shape = STEER.sets.find((s) => s.name === set)!.shape;
  const pts: string[] = [];
  for (let x = 0; x <= 45; x += 0.5) pts.push(`${(x / 45) * W},${H - Math.min(alpha, mu(shape, x)) * (H - 2)}`);
  const full: string[] = [];
  for (let x = 0; x <= 45; x += 0.5) full.push(`${(x / 45) * W},${H - mu(shape, x) * (H - 2)}`);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-9 w-28 shrink-0 sm:w-36" aria-hidden>
      <polyline points={full.join(" ")} fill="none" stroke="var(--muted)" strokeDasharray="3 3" strokeWidth={1} />
      <polygon points={`0,${H} ${pts.join(" ")} ${W},${H}`} fill="var(--accent)" opacity={0.65} />
    </svg>
  );
}

/** Every rule with its min computation and its clipped consequent. */
export function InferenceList() {
  const { r } = useFis();
  const order = RULES.map((_, i) => i).sort((a, b) => r.alphas[b] - r.alphas[a]);

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="rounded-md border border-line bg-surface p-5 sm:p-6 lg:col-span-8">
        <p className="mb-3 font-mono text-eyebrow uppercase text-muted">Mamdani min-clipping per rule</p>
        <ol>
          {order.map((i) => {
            const [dn, vn, sn] = RULES[i];
            const a = r.alphas[i];
            const on = a > 0;
            return (
              <motion.li
                layout
                transition={spring.item}
                key={i}
                className={`grid grid-cols-[2.5rem_1fr_auto] items-center gap-3 border-t border-line py-3 ${
                  on ? "" : "opacity-40"
                }`}
                title={on ? undefined : inference.idle}
              >
                <span className="font-mono text-eyebrow uppercase text-accent">R{i + 1}</span>
                <span className="text-sm leading-relaxed text-soft">
                  {dn} <span className="font-mono text-foreground/85">({r.muD[dn].toFixed(2)})</span> ∧ {vn}{" "}
                  <span className="font-mono text-foreground/85">({r.muV[vn].toFixed(2)})</span> →{" "}
                  <span className="text-foreground">{sn}</span>
                  <span className="ml-2.5 font-mono text-xs text-foreground">α = {a.toFixed(2)}</span>
                </span>
                <Clip set={sn} alpha={a} />
              </motion.li>
            );
          })}
        </ol>
      </div>

      <div className="rounded-md border border-line bg-surface p-5 sm:p-6 lg:col-span-4">
        <p className="font-mono text-eyebrow uppercase text-accent">Aggregation (max)</p>
        <p className="mt-3 text-sm leading-relaxed text-soft">{inference.aggregation}</p>
        <dl className="mt-6 grid gap-4">
          {STEER.sets.map((s, idx) => {
            const contrib = RULES.map((rule, i) => (rule[2] === s.name ? r.alphas[i] : -1)).filter((x) => x >= 0);
            return (
              <div key={s.name} className="grid gap-1.5 rounded-sm border border-line bg-background p-3.5">
                <div className="flex items-baseline justify-between">
                  <dt className="font-display text-sm font-medium text-foreground">{s.name}</dt>
                  <dd className="font-mono text-sm font-medium tabular-nums text-foreground">
                    {r.strengths[s.name].toFixed(2)}
                  </dd>
                </div>
                <div className="h-1.5 rounded-full bg-line">
                  <div
                    className="h-1.5 rounded-full transition-[width] duration-200"
                    style={{ width: `${r.strengths[s.name] * 100}%`, background: `var(--set-${idx + 1})` }}
                  />
                </div>
                <p className="font-mono text-[0.6875rem] text-muted">
                  max({contrib.map((c) => c.toFixed(2)).join(", ")})
                </p>
              </div>
            );
          })}
        </dl>
      </div>
    </div>
  );
}
