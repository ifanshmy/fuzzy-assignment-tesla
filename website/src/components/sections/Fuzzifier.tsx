import { fuzzifier } from "@/content/site";
import { FuzzifierPanel } from "../fis/FuzzifierPanel";
import { Section } from "./Section";

export function Fuzzifier() {
  return (
    <Section id="fuzzifier" index={fuzzifier.index} title={fuzzifier.title} lead={fuzzifier.lead}>
      <p className="mb-8 inline-flex items-center gap-2 rounded-full border border-accent/35 px-3.5 py-1 text-xs text-accent">
        {fuzzifier.tryIt}
      </p>
      <FuzzifierPanel />
      <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="min-w-0 overflow-x-auto lg:col-span-7">
          <table className="w-full text-sm">
            <caption className="mb-3 text-left text-xs text-muted">Table 1 — Membership function parameters</caption>
            <tbody>
              {fuzzifier.table.map((row) => (
                <tr key={row.variable} className="border-t border-line">
                  <th scope="row" className="py-3 pr-4 text-left font-normal text-soft">
                    {row.variable}
                  </th>
                  {row.sets.map((s) => (
                    <td key={s} className="py-3 pr-4 font-mono text-[0.8125rem] text-foreground">
                      {s}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mb-3 mt-10 text-xs text-muted">Line equations (µ = 0 outside the ranges)</p>
          <ul className="grid gap-1.5 font-mono text-[0.8125rem] text-soft">
            {fuzzifier.equations.map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-4 lg:col-start-9">
          <div className="rounded-lg border border-line bg-surface p-6">
            <p className="text-sm font-medium text-accent">{fuzzifier.handCalc.title}</p>
            <ul className="mt-4 grid gap-2 font-mono text-sm text-foreground">
              {fuzzifier.handCalc.lines.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-soft">{fuzzifier.handCalc.note}</p>
          </div>
        </div>
      </div>
    </Section>
  );
}
