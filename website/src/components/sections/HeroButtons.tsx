"use client";
import { hero } from "@/content/site";
import { sound } from "@/lib/sound";

export function HeroButtons({ simHref }: { simHref: string }) {
  return (
    <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
      <a
        href="#problem"
        onPointerEnter={() => sound.hover()}
        onClick={() => sound.click()}
        className="btn-primary w-full sm:w-auto"
      >
        <span>{hero.ctaPrimary}</span>
        <span aria-hidden>↓</span>
      </a>
      <a
        href={simHref}
        target="_blank"
        rel="noopener"
        onPointerEnter={() => sound.hover()}
        onClick={() => sound.click()}
        className="btn-secondary w-full sm:w-auto"
      >
        <span>{hero.ctaSecondary}</span>
        <span aria-hidden>↗</span>
      </a>
    </div>
  );
}
