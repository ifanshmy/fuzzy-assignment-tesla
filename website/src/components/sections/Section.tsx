import { Reveal } from "../motion/Reveal";
import { Parallax } from "../motion/Parallax";
import { ScrambleText } from "../ui/ScrambleText";

export function Section({ id, index, title, lead, children }:
  { id: string; index: string; title: string; lead?: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="relative mx-auto max-w-[90rem] scroll-mt-16 px-5 py-24 lg:px-10 lg:py-32">
      <div className="grid gap-6 border-t border-line pt-8 lg:grid-cols-12">
        <div className="relative lg:col-span-5">
          <Parallax travel={30}>
            <p aria-hidden className="font-mono text-[5rem] leading-none tracking-[-0.06em] text-line-strong lg:text-[7rem]">{index}</p>
          </Parallax>
          <h2 id={`${id}-title`} className="mt-2 text-display">
            <ScrambleText text={title} />
            <span className="text-accent">.</span>
          </h2>
        </div>
        {lead && (
          <Reveal className="lg:col-span-6 lg:col-start-7 lg:pt-6">
            <p className="max-w-[60ch] text-lead text-soft">{lead}</p>
          </Reveal>
        )}
      </div>
      <div className="mt-12 lg:mt-16">{children}</div>
    </section>
  );
}
