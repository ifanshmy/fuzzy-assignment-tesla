import { problem } from "@/content/site";
import { PipelineDiagram } from "../fis/PipelineDiagram";
import { Section } from "./Section";

export function Problem() {
  return (
    <Section id="problem" index={problem.index} title={problem.title} lead={problem.lead} band="surface">
      <div className="grid grid-cols-1 gap-10">
        <PipelineDiagram />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <div className="rounded-md border border-line bg-background p-5 sm:p-6">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <caption className="mb-4 text-left font-mono text-eyebrow uppercase text-muted">
                    Linguistic variables
                  </caption>
                  <thead className="sr-only">
                    <tr>
                      <th>Role</th>
                      <th>Variable</th>
                      <th>Range</th>
                    </tr>
                  </thead>
                  <tbody>
                    {problem.variables.map((x) => (
                      <tr key={x.name} className="border-t border-line">
                        <td className="py-4 pr-3 align-top font-mono text-eyebrow uppercase text-accent">
                          {x.role}
                        </td>
                        <td className="py-4 pr-3 align-top">
                          <span className="font-display text-base font-medium tracking-[-0.02em] text-foreground sm:text-lg">
                            {x.name}
                          </span>
                          <span className="ml-2 font-mono text-sm italic text-accent">{x.symbol}</span>
                          <span className="mt-1 block text-sm text-soft">{x.sets}</span>
                        </td>
                        <td className="whitespace-nowrap py-4 text-right align-top font-mono text-sm tabular-nums text-soft">
                          {x.range}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="rounded-md border border-line bg-background p-5 sm:p-6">
              <p className="font-mono text-eyebrow uppercase text-muted">Four inference stages</p>
              <ol className="mt-4 grid gap-4">
                {problem.pipeline.map((p, i) => (
                  <li key={p.step} className="grid grid-cols-[1.75rem_1fr] gap-3">
                    <span className="font-mono text-xs font-medium text-accent">0{i + 1}</span>
                    <div>
                      <p className="font-display text-base font-medium text-foreground">{p.step}</p>
                      <p className="mt-0.5 text-sm leading-relaxed text-soft">{p.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <p className="text-sm leading-relaxed text-muted">{problem.note}</p>
          </div>
        </div>
      </div>
    </Section>
  );
}
