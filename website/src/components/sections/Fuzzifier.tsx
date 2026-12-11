import { fuzzifier } from "@/content/site";
import { FuzzifierPanel } from "../fis/FuzzifierPanel";
import { Reveal } from "../motion/Reveal";
import { Section } from "./Section";

export function Fuzzifier() {
  return (
    <Section id="fuzzifier" index={fuzzifier.index} title={fuzzifier.title} lead={fuzzifier.lead}>
      <p className="mb-8 inline-flex items-center gap-2 rounded-full border border-accent/40 px-3 py-1 font-mono text-eyebrow uppercase text-accent">
        <span aria-hidden>↓</span> {fuzzifier.tryIt}
      </p>
      <FuzzifierPanel />
      <div className="mt-16 grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <table className="w-full text-sm">
            <caption className="mb-3 text-left font-mono text-eyebrow uppercase text-muted">Table 1 · Membership function parameters</caption>
            <tbody>
              {fuzzifier.table.map((row) => (
                <tr key={row.variable} className="border-t border-line">
                  <th scope="row" className="py-3 pr-4 text-left font-normal text-soft">{row.variable}</th>
                  {row.sets.map((s) => <td key={s} className="py-3 pr-4 font-mono text-[0.8125rem]">{s}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mb-3 mt-10 font-mono text-eyebrow text-muted">LINE EQUATIONS (µ = 0 OUTSIDE THE RANGES)</p>
          <ul className="grid gap-1.5 font-mono text-[0.8125rem] text-soft">
            {fuzzifier.equations.map((e) => <li key={e}>{e}</li>)}
          </ul>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
          <div className="rounded-lg border border-line bg-surface p-6">
            <p className="font-mono text-sm text-accent">{fuzzifier.handCalc.title}</p>
            <ul className="mt-4 grid gap-2 font-mono text-sm">
              {fuzzifier.handCalc.lines.map((l) => <li key={l}>{l}</li>)}
            </ul>
            <p className="mt-4 text-sm text-soft">{fuzzifier.handCalc.note}</p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
