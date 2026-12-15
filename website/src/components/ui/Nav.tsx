"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { asset, site } from "@/content/site";
import { sound } from "@/lib/sound";
import { SoundToggle } from "./SoundToggle";
import { ThemeToggle } from "./ThemeToggle";
import { ScrambleText } from "./ScrambleText";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function Nav() {
  const bar = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    gsap.fromTo(bar.current, { scaleX: 0 }, {
      scaleX: 1, ease: "none",
      scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 0.3 },
    });
  });

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-background">
      <nav aria-label="Sections" className="mx-auto flex h-14 max-w-[90rem] items-center justify-between gap-6 px-5 lg:px-10">
        <a href="#top" className="whitespace-nowrap font-mono text-eyebrow uppercase text-foreground" onPointerEnter={() => sound.hover()}>
          {site.author}<span className="text-accent">/</span>{site.matric}
        </a>
        <ul className="hidden items-center gap-6 xl:flex">
          {site.nav.map((n, i) => (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                onPointerEnter={() => sound.hover()}
                onClick={() => sound.click()}
                className="whitespace-nowrap font-mono text-eyebrow uppercase text-muted transition-colors duration-150 ease-entrance hover:text-foreground"
              >
                <span className="text-numeral">0{i + 1}</span> <ScrambleText text={n.label} />
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <SoundToggle />
          <a
            href={asset(site.links.pdf)}
            target="_blank"
            rel="noopener"
            onClick={() => sound.click()}
            className="hidden h-8 items-center whitespace-nowrap rounded-full bg-foreground px-4 font-mono text-eyebrow uppercase text-background transition-colors duration-150 ease-entrance hover:bg-accent sm:flex"
          >
            Report PDF
          </a>
        </div>
      </nav>
      <div ref={bar} aria-hidden className="absolute inset-x-0 -bottom-px h-px origin-left bg-accent" />
    </header>
  );
}
