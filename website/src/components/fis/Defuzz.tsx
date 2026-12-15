"use client";
import { defuzzifier } from "@/content/site";
import { useFis } from "@/lib/useFis";
import { OutputChart } from "./OutputChart";

export function Defuzz() {
  const { r } = useFis();
  const values: Record<string, number> = { cog: r.cog, wa: r.wa, mom: r.mom, fom: r.fom, lom: r.lom };
  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="rounded-md border border-line bg-background p-5 sm:p-6 lg:col-span-8">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3 border-b border-line pb-3">
          <span className="font-mono text-eyebrow uppercase text-muted">Aggregated output & COG</span>
          <span className="font-mono text-sm tabular-nums text-soft">
            {defuzzifier.formula} = {r.moment.toFixed(1)} / {r.area.toFixed(2)} ={" "}
            <span className="font-medium text-accent">{r.cog.toFixed(2)}°</span>
          </span>
        </div>
        <OutputChart />
      </div>
      <div className="flex flex-col justify-between gap-6 rounded-md border border-line bg-background p-5 sm:p-6 lg:col-span-4">
        <table className="w-full">
          <caption className="mb-3 text-left font-mono text-eyebrow uppercase text-muted">
            Defuzzification methods
          </caption>
          <tbody>
            {defuzzifier.methods.map((m) => (
              <tr key={m.key} className="border-b border-line last:border-b-0">
                <th scope="row" className="py-3 text-left text-sm font-normal text-soft">
                  {m.name}
                  {m.tag && (
                    <span className="ml-2 rounded-xs bg-accent px-2 py-0.5 font-mono text-[0.625rem] font-medium uppercase text-accent-ink">
                      {m.tag}
                    </span>
                  )}
                </th>
                <td
                  className={`py-3 text-right font-mono text-sm tabular-nums ${
                    m.key === "cog" ? "font-medium text-accent" : "text-foreground"
                  }`}
                >
                  {values[m.key].toFixed(2)}°
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="border-t border-line pt-4 text-sm leading-relaxed text-soft">{defuzzifier.why}</p>
      </div>
    </div>
  );
}
