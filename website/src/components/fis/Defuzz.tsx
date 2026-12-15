"use client";
import { defuzzifier } from "@/content/site";
import { useFis } from "@/lib/useFis";
import { OutputChart } from "./OutputChart";

export function Defuzz() {
  const { r } = useFis();
  const values: Record<string, number> = { cog: r.cog, wa: r.wa, mom: r.mom, fom: r.fom, lom: r.lom };
  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="lg:col-span-8">
        <OutputChart />
        <p className="mt-6 font-mono text-sm tabular-nums text-soft">
          {defuzzifier.formula} = {r.moment.toFixed(1)} / {r.area.toFixed(2)} ={" "}
          <span className="text-accent">{r.cog.toFixed(2)}°</span>
        </p>
      </div>
      <div className="lg:col-span-4">
        <table className="w-full">
          <caption className="mb-3 text-left font-mono text-eyebrow uppercase text-muted">Defuzzification methods</caption>
          <tbody>
            {defuzzifier.methods.map((m) => (
              <tr key={m.key} className="border-b border-line">
                <th scope="row" className="py-3 text-left text-sm font-normal text-soft">
                  {m.name}
                  {m.tag && <span className="ml-2 rounded-full bg-accent px-2 py-0.5 font-mono text-[0.625rem] uppercase text-background">{m.tag}</span>}
                </th>
                <td className={`py-3 text-right font-mono tabular-nums ${m.key === "cog" ? "text-accent" : ""}`}>{values[m.key].toFixed(2)}°</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-6 text-sm leading-relaxed text-soft">{defuzzifier.why}</p>
      </div>
    </div>
  );
}
