import { asset, defuzzifier, figures, inference, rules, surfaceCopy } from "@/content/site";
import { Defuzz } from "../fis/Defuzz";
import { InferenceList } from "../fis/InferenceList";
import { RuleGrid } from "../fis/RuleGrid";
import { SurfaceMap } from "../fis/SurfaceMap";
import { Section } from "./Section";

export function Rules() {
  return (
    <Section id="rules" index={rules.index} title={rules.title} lead={rules.lead} band="surface">
      <RuleGrid />
    </Section>
  );
}

export function Inference() {
  return (
    <Section id="inference" index={inference.index} title={inference.title} lead={inference.lead} band="default">
      <InferenceList />
    </Section>
  );
}

export function Defuzzifier() {
  return (
    <Section id="defuzzifier" index={defuzzifier.index} title={defuzzifier.title} lead={defuzzifier.lead} band="surface">
      <Defuzz />
    </Section>
  );
}

export function Surface() {
  return (
    <Section id="surface" index={surfaceCopy.index} title={surfaceCopy.title} lead={surfaceCopy.lead} band="default">
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <SurfaceMap />
        </div>
        <div className="flex flex-col justify-between gap-6 lg:col-span-5">
          <div className="rounded-md border border-line bg-surface p-5 sm:p-6">
            <p className="font-mono text-eyebrow uppercase text-muted">Surface observations</p>
            <ol className="mt-4 grid gap-4">
              {surfaceCopy.findings.map((f, i) => (
                <li key={i} className="grid grid-cols-[1.75rem_1fr] gap-2.5 text-sm leading-relaxed text-soft">
                  <span className="font-mono text-xs font-medium text-accent">0{i + 1}</span>
                  <span>{f}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="rounded-md border border-set-2/40 bg-surface p-5">
            <p className="font-mono text-eyebrow uppercase text-set-2">Design limitation</p>
            <p className="mt-2 text-sm leading-relaxed text-soft">{surfaceCopy.limitation}</p>
          </div>
        </div>
      </div>
    </Section>
  );
}

export function Figures() {
  return (
    <section
      id="figures"
      aria-labelledby="figures-title"
      className="border-t border-line bg-surface py-20 lg:min-h-[calc(100svh-4rem)] lg:py-24"
    >
      <div className="wrap">
        <p className="font-mono text-eyebrow uppercase text-accent">Verification figures</p>
        <h2
          id="figures-title"
          className="mt-2 font-display text-[2rem] font-semibold leading-[1.06] tracking-[-0.035em] text-foreground sm:text-display"
        >
          {figures.title}
        </h2>

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {figures.items.map((f, idx) => (
            <li key={f.src} className={idx === 4 ? "sm:col-span-2 lg:col-span-2" : ""}>
              <a
                href={asset(f.src)}
                target="_blank"
                rel="noopener"
                className="card-lift group flex h-full flex-col overflow-hidden rounded-md border border-line bg-background"
              >
                <div className="flex min-h-12 items-center justify-between gap-3 border-b border-line px-4 py-2.5">
                  <span className="truncate font-mono text-xs uppercase tracking-[0.04em] text-soft group-hover:text-foreground">
                    Fig 0{idx + 1} · {f.caption}
                  </span>
                  <span
                    aria-hidden
                    className="shrink-0 font-mono text-xs text-muted transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                  >
                    ↗
                  </span>
                </div>
                <div className="relative flex-1 overflow-hidden bg-paper">
                  {/* eslint-disable-next-line @next/next/no-img-element -- static export, figures are pre-sized PNG/JPG */}
                  <img
                    src={asset(f.src)}
                    alt={f.caption}
                    loading="lazy"
                    className="aspect-[16/10] h-full w-full object-contain transition-transform duration-300 ease-entrance group-hover:scale-[1.025]"
                  />
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
