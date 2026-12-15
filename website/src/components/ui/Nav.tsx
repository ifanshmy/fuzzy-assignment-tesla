"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useEffect, useRef, useState } from "react";
import { asset, site } from "@/content/site";
import { sound } from "@/lib/sound";
import { SoundToggle } from "./SoundToggle";
import { ThemeToggle } from "./ThemeToggle";
import { ScrambleText } from "./ScrambleText";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function Nav() {
  const bar = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  useGSAP(() => {
    gsap.fromTo(bar.current, { scaleX: 0 }, {
      scaleX: 1, ease: "none",
      scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 0.3 },
    });
  });

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-background">
      <nav aria-label="Sections" className="mx-auto flex h-14 max-w-[90rem] items-center justify-between gap-4 px-5 lg:px-10">
        <a
          href="#top"
          className="whitespace-nowrap font-mono text-eyebrow uppercase text-foreground"
          onPointerEnter={() => sound.hover()}
          onClick={() => setOpen(false)}
        >
          {site.author}<span className="text-accent">/</span>{site.matric}
        </a>
        <ul className="hidden items-center gap-5 lg:flex xl:gap-6">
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
        <div className="flex items-center gap-2.5 sm:gap-3">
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
          <button
            type="button"
            onClick={() => { setOpen((v) => !v); sound.click(); }}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-8 w-8 place-items-center rounded-full border border-line text-foreground transition-colors duration-150 hover:border-line-strong lg:hidden"
          >
            <svg viewBox="0 0 18 18" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
              {open ? <path d="M4 4l10 10M14 4L4 14" /> : <path d="M3 5.5h12M3 9h12M3 12.5h12" />}
            </svg>
          </button>
        </div>
      </nav>
      <div ref={bar} aria-hidden className="absolute inset-x-0 -bottom-px h-px origin-left bg-accent" />

      {open && (
        <div
          id="mobile-nav"
          className="fixed inset-x-0 top-14 bottom-0 z-50 flex flex-col justify-between overflow-y-auto border-t border-line bg-background px-6 py-8 lg:hidden"
        >
          <ul className="grid">
            {site.nav.map((n, i) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  onClick={() => { setOpen(false); sound.click(); }}
                  className="flex items-center justify-between border-b border-line py-4 text-2xl font-medium tracking-[-0.02em] text-foreground transition-colors hover:text-accent"
                >
                  <span>{n.label}</span>
                  <span className="font-mono text-xs text-muted">0{i + 1}</span>
                </a>
              </li>
            ))}
          </ul>
          <a
            href={asset(site.links.pdf)}
            target="_blank"
            rel="noopener"
            onClick={() => { setOpen(false); sound.click(); }}
            className="mt-8 inline-flex h-11 w-full items-center justify-center rounded-full bg-foreground font-mono text-eyebrow uppercase text-background transition-colors hover:bg-accent"
          >
            Report PDF
          </a>
        </div>
      )}
    </header>
  );
}
