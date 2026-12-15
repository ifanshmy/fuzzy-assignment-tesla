import { asset, hero, site } from "@/content/site";
import { HeroButtons } from "./HeroButtons";
import { SimFrame } from "./SimFrame";

export function Hero() {
  return (
    <section
      id="top"
      aria-label="Fuzzy steering controller overview"
      className="relative flex min-h-[100svh] flex-col justify-between bg-background pt-20 pb-6 lg:h-[100svh] lg:max-h-[980px] lg:pt-[5.25rem] lg:pb-6"
    >
      <div className="wrap flex flex-1 flex-col justify-between gap-5">
        <div className="grid gap-5 lg:grid-cols-12 lg:items-end" data-enter>
          <div className="lg:col-span-7">
            <p className="font-mono text-eyebrow uppercase text-accent">{hero.eyebrow}</p>
            <h1 className="mt-2.5 font-display text-[2.25rem] font-semibold leading-[1.02] tracking-[-0.038em] text-foreground sm:text-[2.85rem] lg:text-[3.35rem]">
              {hero.title}
            </h1>
          </div>
          <div className="lg:col-span-5 lg:pl-4">
            <p className="max-w-[48ch] text-[0.975rem] leading-[1.55] text-soft">{hero.lead}</p>
            <HeroButtons simHref={asset(site.links.sim)} />
          </div>
        </div>

        <div className="min-h-[20rem] flex-1 lg:min-h-0" data-enter data-enter-delay="1">
          <SimFrame />
        </div>

        <dl
          className="grid grid-cols-2 border-t border-line pt-4 md:grid-cols-4"
          data-enter
          data-enter-delay="2"
        >
          {hero.stats.map((s, i) => (
            <div
              key={s.label}
              className={`py-2 ${i % 2 ? "pl-4" : ""} md:pl-5 md:first:pl-0 ${i ? "md:border-l md:border-line" : ""}`}
            >
              <dt className="font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-muted">{s.label}</dt>
              <dd className="mt-1 font-mono text-[1.5rem] font-medium leading-none tracking-[-0.03em] tabular-nums text-foreground sm:text-[1.75rem]">
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
