import { problem } from "@/content/site";
import { Reveal } from "../motion/Reveal";
import { Section } from "./Section";

export function Problem() {
  return (
    <Section id="problem" index={problem.index} title={problem.title} lead={problem.lead}>
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <table className="w-full">
            <caption className="mb-3 text-left font-mono text-eyebrow uppercase text-muted">Linguistic variables</caption>
            <thead className="sr-only">
              <tr><th>Role</th><th>Variable</th><th>Range</th><th>Fuzzy sets</th></tr>
            </thead>
            <tbody>
              {problem.variables.map((x, i) => (
                <tr key={x.name} className="border-t border-line">
                  <td className="py-5 pr-4 align-top font-mono text-eyebrow uppercase text-muted">{x.role}</td>
                  <td className="py-5 pr-4 align-top">
                    <Reveal delay={i * 0.06}>
                      <span className="text-[1.25rem] tracking-[-0.02em]">{x.name}</span>
                      <span className="ml-2 font-mono italic text-accent">{x.symbol}</span>
                      <span className="mt-1 block text-sm text-soft">{x.sets}</span>
                    </Reveal>
                  </td>
                  <td className="py-5 text-right align-top font-mono text-sm tabular-nums text-soft">{x.range}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="lg:col-span-4 lg:col-start-9">
          <p className="font-mono text-eyebrow uppercase text-muted">Four components</p>
          <ol className="mt-3">
            {problem.pipeline.map((p, i) => (
              <li key={p.step} className="relative border-l border-line py-3 pl-6">
                <span aria-hidden className="absolute -left-[5px] top-[1.15rem] h-[9px] w-[9px] rounded-full border border-accent bg-background" />
                <Reveal delay={i * 0.08}>
                  <p className="text-[1.05rem]">{p.step}</p>
                  <p className="text-sm text-soft">{p.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm leading-relaxed text-muted">{problem.note}</p>
        </div>
      </div>
    </Section>
  );
}
