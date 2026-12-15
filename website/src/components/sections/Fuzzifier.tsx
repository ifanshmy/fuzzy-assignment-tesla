import { fuzzifier } from "@/content/site";
import { FuzzifierPanel } from "../fis/FuzzifierPanel";
import { Section } from "./Section";

export function Fuzzifier() {
  return (
    <Section id="fuzzifier" index={fuzzifier.index} title={fuzzifier.title} lead={fuzzifier.lead} band="default">
      <div className="mb-8 inline-flex items-center gap-2 rounded-md border border-accent/35 bg-surface px-3.5 py-2 font-mono text-xs uppercase tracking-[0.06em] text-accent">
        <span aria-hidden>↓</span>
        <span>{fuzzifier.tryIt}</span>
      </div>

      <FuzzifierPanel />

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <div className="min-w-0 rounded-md border border-line bg-surface p-5 sm:p-6 lg:col-span-7">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[460px] text-sm">
              <caption className="mb-4 text-left font-mono text-eyebrow uppercase text-muted">
                Table 1 · Membership function parameters
              </caption>
              <tbody>
                {fuzzifier.table.map((row) => (
                  <tr key={row.variable} className="border-t border-line">
                    <th scope="row" className="py-3 pr-4 text-left font-medium text-foreground">
                      {row.variable}
                    </th>
                    {row.sets.map((s) => (
                      <td key={s} className="py-3 pr-4 font-mono text-[0.8125rem] text-soft">
                        {s}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mb-3 mt-8 font-mono text-eyebrow uppercase text-muted">
            Line equations (µ = 0 outside the ranges)
          </p>
          <ul className="grid gap-1.5 font-mono text-[0.8125rem] text-soft">
            {fuzzifier.equations.map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5">
          <div className="h-full rounded-md border border-line bg-surface p-5 sm:p-6">
            <p className="font-mono text-eyebrow uppercase text-accent">{fuzzifier.handCalc.title}</p>
            <ul className="mt-4 grid gap-2.5 font-mono text-sm text-foreground">
              {fuzzifier.handCalc.lines.map((l) => (
                <li key={l} className="rounded-sm border border-line bg-background px-3 py-2">
                  {l}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm leading-relaxed text-soft">{fuzzifier.handCalc.note}</p>
          </div>
        </div>
      </div>
    </Section>
  );
}
