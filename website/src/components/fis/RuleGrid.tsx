"use client";
import { useState } from "react";
import { rules } from "@/content/site";
import { DIST, RULES, SPEED } from "@/lib/fis";
import { sound } from "@/lib/sound";
import { useFis } from "@/lib/useFis";

/** 3 x 3 rule table. Each cell highlights with its firing strength. */
export function RuleGrid() {
  const { r } = useFis();
  const [hover, setHover] = useState<number | null>(null);
  const focus = hover ?? r.alphas.indexOf(Math.max(...r.alphas));
  const [dn, vn, sn] = RULES[focus];

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="min-w-0 rounded-md border border-line bg-background p-4 sm:p-6 lg:col-span-7">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[440px] table-fixed border-separate border-spacing-2">
            <caption className="sr-only">
              Rule base: steering output for each distance and speed set, with firing strength
            </caption>
            <thead>
              <tr>
                <th scope="col" className="w-[24%] p-2 text-left font-mono text-eyebrow uppercase text-muted">
                  Distance \ Speed
                </th>
                {SPEED.sets.map((s) => (
                  <th key={s.name} scope="col" className="p-2 text-left font-normal">
                    <span className="block text-sm font-medium text-foreground">{s.name}</span>
                    <span className="font-mono text-xs tabular-nums text-muted">
                      µ {r.muV[s.name].toFixed(2)}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {DIST.sets.map((ds, row) => (
                <tr key={ds.name}>
                  <th scope="row" className="p-2 text-left font-normal">
                    <span className="block text-sm font-medium text-foreground">{ds.name}</span>
                    <span className="font-mono text-xs tabular-nums text-muted">
                      µ {r.muD[ds.name].toFixed(2)}
                    </span>
                  </th>
                  {SPEED.sets.map((_, col) => {
                    const i = row * 3 + col;
                    const a = r.alphas[i];
                    return (
                      <td key={i} className="p-0">
                        <button
                          type="button"
                          onPointerEnter={() => { setHover(i); sound.hover(); }}
                          onPointerLeave={() => setHover(null)}
                          onFocus={() => setHover(i)}
                          onBlur={() => setHover(null)}
                          className={`relative block min-h-24 w-full overflow-hidden rounded-md border p-3 text-left transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0 ${
                            focus === i ? "border-accent" : "border-line"
                          }`}
                          aria-label={`Rule ${i + 1}: ${RULES[i][0]} and ${RULES[i][1]} gives ${RULES[i][2]}, strength ${a.toFixed(2)}`}
                        >
                          <span
                            aria-hidden
                            className="absolute inset-0 bg-accent transition-opacity duration-200"
                            style={{ opacity: a * 0.45 }}
                          />
                          <span className="relative block font-mono text-[0.6875rem] uppercase text-muted">
                            R{i + 1}
                          </span>
                          <span
                            className={`relative mt-1 block font-display text-base font-medium ${
                              a > 0 ? "text-foreground" : "text-muted"
                            }`}
                          >
                            {RULES[i][2]}
                          </span>
                          <span className="relative mt-1 block font-mono text-xs tabular-nums text-foreground/85">
                            α {a.toFixed(2)}
                          </span>
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex flex-col justify-between gap-6 rounded-md border border-line bg-background p-6 lg:col-span-5">
        <div>
          <p className="font-mono text-eyebrow uppercase text-accent">Active rule inspector · Rule {focus + 1}</p>
          <p className="mt-4 font-display text-[1.5rem] font-medium leading-snug tracking-[-0.02em] text-foreground">
            <span className="text-muted">IF</span> distance is{" "}
            <span className="text-set-1">{dn.toLowerCase()}</span>{" "}
            <span className="text-muted">AND</span> speed is{" "}
            <span className="text-set-2">{vn.toLowerCase()}</span>{" "}
            <span className="text-muted">THEN</span> steering is{" "}
            <span className="text-accent">{sn.toLowerCase()}</span>
          </p>
          <p className="mt-5 rounded-sm border border-line bg-surface px-3.5 py-2.5 font-mono text-sm tabular-nums text-soft">
            α = min({r.muD[dn].toFixed(2)}, {r.muV[vn].toFixed(2)}) ={" "}
            <span className="font-medium text-foreground">{r.alphas[focus].toFixed(2)}</span>
          </p>
        </div>
        <p className="border-t border-line pt-4 font-mono text-xs text-muted">{rules.legend}</p>
      </div>
    </div>
  );
}
