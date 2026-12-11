"use client";
import { hero } from "@/content/site";
import { sound } from "@/lib/sound";

export function HeroButtons({ simHref }: { simHref: string }) {
  return (
    <div className="mt-6 flex flex-wrap gap-3">
      <a
        href="#problem"
        onPointerEnter={() => sound.hover()}
        onClick={() => sound.click()}
        className="group relative inline-flex h-11 items-center gap-2 overflow-hidden rounded-full bg-foreground px-5 text-sm font-medium text-background"
      >
        <span className="absolute inset-0 origin-left scale-x-0 bg-accent transition-transform duration-[250ms] ease-plate group-hover:scale-x-100" />
        <span className="relative">{hero.ctaPrimary}</span>
        <span aria-hidden className="relative transition-transform duration-200 ease-entrance group-hover:translate-y-0.5">↓</span>
      </a>
      <a
        href={simHref}
        target="_blank"
        rel="noopener"
        onPointerEnter={() => sound.hover()}
        onClick={() => sound.click()}
        className="inline-flex h-11 items-center gap-2 rounded-full border border-line-strong px-5 text-sm text-soft transition-colors duration-150 ease-entrance hover:border-foreground hover:text-foreground"
      >
        {hero.ctaSecondary} <span aria-hidden>↗</span>
      </a>
    </div>
  );
}
