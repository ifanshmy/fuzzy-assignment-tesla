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
        className="inline-flex h-11 items-center gap-2 rounded-full bg-accent px-5 text-sm font-medium text-accent-ink transition-opacity duration-150 hover:opacity-90 active:scale-[0.98]"
      >
        <span>{hero.ctaPrimary}</span>
      </a>
      <a
        href={simHref}
        target="_blank"
        rel="noopener"
        onPointerEnter={() => sound.hover()}
        onClick={() => sound.click()}
        className="inline-flex h-11 items-center gap-2 rounded-full border border-line-strong px-5 text-sm text-soft transition-colors duration-150 hover:border-foreground hover:text-foreground active:scale-[0.98]"
      >
        <span>{hero.ctaSecondary}</span>
      </a>
    </div>
  );
}
