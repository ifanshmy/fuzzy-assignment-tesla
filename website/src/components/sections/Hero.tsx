import { asset, hero, site } from "@/content/site";
import { HeroButtons } from "./HeroButtons";
import { SimFrame } from "./SimFrame";

export function Hero() {
  return (
    <section id="top" aria-label="Introduction" className="relative mx-auto max-w-[90rem] px-5 pt-24 lg:px-10 lg:pt-28">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end" data-enter>
        <div className="lg:col-span-8">
          <p className="text-sm text-accent">KKMM4843 — Fuzzy steering inference system</p>
          <h1 className="mt-4 text-[2.75rem] font-medium leading-[0.98] tracking-[-0.042em] text-foreground sm:text-display lg:text-impact">
            {hero.title}
          </h1>
        </div>
        <div className="lg:col-span-4">
          <p className="max-w-[44ch] text-lead text-soft">{hero.lead}</p>
          <HeroButtons simHref={asset(site.links.sim)} />
        </div>
      </div>

      <div className="mt-10 lg:mt-14" data-enter data-enter-delay="1">
        <SimFrame />
      </div>

      <dl className="mt-10 grid grid-cols-2 border-y border-line md:grid-cols-4" data-enter data-enter-delay="2">
        {hero.stats.map((s, i) => (
          <div
            key={s.label}
            className={`py-6 ${i % 2 ? "pl-5" : ""} md:pl-5 md:first:pl-0 ${i ? "md:border-l md:border-line" : ""}`}
          >
            <dt className="text-xs text-muted">{s.label}</dt>
            <dd className="mt-2 font-mono text-[2rem] tracking-[-0.04em] tabular-nums text-foreground">{s.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
