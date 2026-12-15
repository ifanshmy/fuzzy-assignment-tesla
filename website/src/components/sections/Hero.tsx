import { asset, hero, site } from "@/content/site";
import { Reveal } from "../motion/Reveal";
import { WeightTitle } from "../ui/WeightTitle";
import { HeroButtons } from "./HeroButtons";
import { SimFrame } from "./SimFrame";

export function Hero() {
  return (
    <section id="top" aria-label="Introduction" className="relative mx-auto max-w-[90rem] px-5 pt-24 lg:px-10 lg:pt-28">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <Reveal><p className="font-mono text-eyebrow uppercase text-accent">{hero.eyebrow}</p></Reveal>
          <WeightTitle text={hero.title} className="mt-5 text-[2.75rem] leading-[0.98] tracking-[-0.045em] sm:text-display lg:text-impact" />
        </div>
        <div className="lg:col-span-4">
          <Reveal delay={0.5}>
            <p className="max-w-[44ch] text-lead text-soft">{hero.lead}</p>
            <HeroButtons simHref={asset(site.links.sim)} />
          </Reveal>
        </div>
      </div>

      <Reveal delay={0.7} distance="2rem" className="mt-10 lg:mt-14">
        <SimFrame />
      </Reveal>

      <dl className="mt-10 grid grid-cols-2 border-y border-line md:grid-cols-4">
        {hero.stats.map((s, i) => (
          <Reveal key={s.label} delay={0.1 * i} className={`py-6 ${i % 2 ? "pl-5" : ""} md:pl-5 md:first:pl-0 ${i ? "md:border-l md:border-line" : ""}`}>
            <dt className="font-mono text-eyebrow uppercase text-muted">{s.label}</dt>
            <dd className="mt-2 font-mono text-[2rem] tracking-[-0.04em] text-foreground">{s.value}</dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
