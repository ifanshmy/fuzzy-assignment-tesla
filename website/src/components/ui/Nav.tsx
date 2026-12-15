"use client";
import { useEffect, useState } from "react";
import { asset, site } from "@/content/site";
import { sound } from "@/lib/sound";
import { SoundToggle } from "./SoundToggle";
import { ThemeToggle } from "./ThemeToggle";

export function Nav() {
  const [open, setOpen] = useState(false);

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
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-background/95 backdrop-blur-md">
      <nav aria-label="Sections" className="mx-auto flex h-14 max-w-[90rem] items-center justify-between gap-6 px-5 lg:px-10">
        <a
          href="#top"
          className="whitespace-nowrap text-sm font-medium tracking-[-0.01em] text-foreground"
          onPointerEnter={() => sound.hover()}
          onClick={() => setOpen(false)}
        >
          {site.author} <span className="font-mono text-xs text-accent">{site.matric}</span>
        </a>

        <ul className="hidden items-center gap-7 xl:flex">
          {site.nav.map((n, i) => (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                onPointerEnter={() => sound.hover()}
                onClick={() => sound.click()}
                className="whitespace-nowrap text-[0.8125rem] text-muted transition-colors duration-150 ease-entrance hover:text-foreground"
              >
                <span className="mr-1.5 font-mono text-[0.6875rem] text-numeral">0{i + 1}</span>
                {n.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <SoundToggle />
          <a
            href={asset(site.links.pdf)}
            target="_blank"
            rel="noopener"
            onClick={() => sound.click()}
            className="hidden h-8 items-center whitespace-nowrap rounded-full bg-accent px-4 text-xs font-medium text-accent-ink transition-opacity duration-150 hover:opacity-90 sm:inline-flex"
          >
            Report PDF
          </a>
          <button
            type="button"
            onClick={() => { setOpen((v) => !v); sound.click(); }}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-9 w-9 place-items-center rounded-full border border-line text-foreground transition-colors hover:border-line-strong xl:hidden"
          >
            <svg viewBox="0 0 18 18" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
              {open ? <path d="M4 4l10 10M14 4L4 14" /> : <path d="M3 5.5h12M3 9h12M3 12.5h12" />}
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <div
          id="mobile-nav"
          className="fixed inset-x-0 top-14 bottom-0 z-50 flex flex-col justify-between overflow-y-auto border-t border-line bg-background px-6 py-8 xl:hidden"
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
            className="mt-8 inline-flex h-11 w-full items-center justify-center rounded-full bg-accent text-sm font-medium text-accent-ink"
          >
            Download report PDF
          </a>
        </div>
      )}
    </header>
  );
}
