import { problem } from "@/content/site";
import { Section } from "./Section";

export function Problem() {
  return (
    <Section id="problem" index={problem.index} title={problem.title} lead={problem.lead}>
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="min-w-0 overflow-x-auto lg:col-span-7">
          <table className="w-full">
            <caption className="mb-3 text-left text-xs text-muted">Linguistic variables</caption>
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
                  <td className="py-5 pr-4 align-top text-xs text-muted">{x.role}</td>
                  <td className="py-5 pr-4 align-top">
                    <span className="text-[1.25rem] font-medium tracking-[-0.02em] text-foreground">{x.name}</span>
                    <span className="ml-2 font-mono italic text-accent">{x.symbol}</span>
                    <span className="mt-1 block text-sm text-soft">{x.sets}</span>
                  </td>
                  <td className="whitespace-nowrap py-5 text-right align-top font-mono text-sm tabular-nums text-soft">
                    {x.range}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="lg:col-span-4 lg:col-start-9">
          <p className="text-xs text-muted">Four components</p>
          <ol className="mt-3">
            {problem.pipeline.map((p) => (
              <li key={p.step} className="relative border-l border-line py-3 pl-6">
                <span
                  aria-hidden
                  className="absolute -left-[5px] top-[1.15rem] h-[9px] w-[9px] rounded-full border border-accent bg-background"
                />
                <p className="text-[1.05rem] font-medium text-foreground">{p.step}</p>
                <p className="text-sm text-soft">{p.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm leading-relaxed text-muted">{problem.note}</p>
        </div>
      </div>
    </Section>
  );
}
