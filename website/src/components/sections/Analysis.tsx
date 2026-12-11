import { asset, defuzzifier, figures, inference, rules, surfaceCopy } from "@/content/site";
import { Defuzz } from "../fis/Defuzz";
import { InferenceList } from "../fis/InferenceList";
import { RuleGrid } from "../fis/RuleGrid";
import { SurfaceMap } from "../fis/SurfaceMap";
import { Reveal } from "../motion/Reveal";
import { Section } from "./Section";

export function Rules() {
  return (
    <Section id="rules" index={rules.index} title={rules.title} lead={rules.lead}>
      <RuleGrid />
      <p className="mt-6 font-mono text-[0.8125rem] text-muted">{rules.legend}</p>
    </Section>
  );
}

export function Inference() {
  return (
    <Section id="inference" index={inference.index} title={inference.title} lead={inference.lead}>
      <InferenceList />
    </Section>
  );
}

export function Defuzzifier() {
  return (
    <Section id="defuzzifier" index={defuzzifier.index} title={defuzzifier.title} lead={defuzzifier.lead}>
      <Defuzz />
    </Section>
  );
}

export function Surface() {
  return (
    <Section id="surface" index={surfaceCopy.index} title={surfaceCopy.title} lead={surfaceCopy.lead}>
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7"><SurfaceMap /></div>
        <div className="lg:col-span-4 lg:col-start-9">
          <ol className="grid gap-5">
            {surfaceCopy.findings.map((f, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <li className="grid grid-cols-[2rem_1fr] gap-2 text-sm leading-relaxed text-soft">
                  <span className="font-mono text-muted">0{i + 1}</span>{f}
                </li>
              </Reveal>
            ))}
          </ol>
          <Reveal delay={0.3}>
            <div className="mt-8 border-l-2 border-set-2 pl-4">
              <p className="font-mono text-eyebrow uppercase text-set-2">Limitation</p>
              <p className="mt-2 text-sm leading-relaxed text-soft">{surfaceCopy.limitation}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

export function Figures() {
  return (
    <section aria-labelledby="figures-title" className="mx-auto max-w-[90rem] px-5 pb-8 lg:px-10">
      <h2 id="figures-title" className="font-mono text-eyebrow uppercase text-muted">{figures.title}</h2>
      <ul className="mt-6 flex snap-x gap-4 overflow-x-auto pb-4 [scrollbar-width:thin]">
        {figures.items.map((f, i) => (
          <li key={f.src} className="w-[min(78vw,26rem)] shrink-0 snap-start">
            <a href={asset(f.src)} target="_blank" rel="noopener" className="group block">
              <div className="overflow-hidden rounded-md border border-line bg-foreground">
                {/* eslint-disable-next-line @next/next/no-img-element -- static export, figures are pre-sized PNG/JPG */}
                <img src={asset(f.src)} alt={f.caption} loading="lazy"
                  className="aspect-[16/10] w-full object-contain transition-transform duration-500 ease-entrance group-hover:scale-[1.03]" />
              </div>
              <p className="mt-3 text-sm text-soft"><span className="font-mono text-muted">Fig. {i + 1}</span> · {f.caption} <span aria-hidden>↗</span></p>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
