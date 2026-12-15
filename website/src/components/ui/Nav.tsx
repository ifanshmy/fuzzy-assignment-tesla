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
      <nav aria-label="Primary navigation" className="wrap flex h-16 items-center justify-between gap-4">
        <a
          href="#top"
          className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap font-mono text-eyebrow uppercase text-foreground"
          onPointerEnter={() => sound.hover()}
          onClick={() => setOpen(false)}
        >
          <span aria-hidden className="inline-block h-2 w-2 rounded-xs bg-accent" />
          <span className="font-medium tracking-[0.06em]">{site.author}</span>
          <span className="text-muted">/</span>
          <span className="text-muted">{site.matric}</span>
        </a>

        <ul className="hidden items-center gap-6 lg:flex">
          {site.nav.map((n, i) => (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                onPointerEnter={() => sound.hover()}
                onClick={() => sound.click()}
                className="link-underline inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap font-mono text-eyebrow uppercase text-muted transition-colors duration-150 hover:text-foreground"
              >
                <span className="text-numeral">0{i + 1}</span>
                <span>{n.label}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <SoundToggle />
          <a
            href={asset(site.links.pdf)}
            target="_blank"
            rel="noopener"
            onClick={() => sound.click()}
            className="btn-primary hidden !min-h-10 !px-3.5 !text-xs font-mono uppercase tracking-[0.06em] sm:inline-flex"
          >
            Download PDF
          </a>
          <button
            type="button"
            onClick={() => { setOpen((v) => !v); sound.click(); }}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            className="grid h-11 w-11 place-items-center rounded-md border border-line text-foreground transition-colors duration-150 hover:border-line-strong hover:bg-surface-2 lg:hidden"
          >
            <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
              {open ? (
                <path d="M5 5l10 10M15 5L5 15" strokeLinecap="round" />
              ) : (
                <path d="M3 6h14M3 10h14M3 14h14" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 top-16 bottom-0 z-50 flex flex-col justify-between overflow-y-auto border-t border-line bg-background p-6 lg:hidden"
        >
          <ul className="grid gap-1">
            {site.nav.map((n, i) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  onClick={() => { setOpen(false); sound.click(); }}
                  className="flex min-h-14 items-center justify-between border-b border-line font-display text-2xl font-medium tracking-[-0.02em] text-foreground transition-colors hover:text-accent"
                >
                  <span>{n.label}</span>
                  <span className="font-mono text-xs text-muted">0{i + 1}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-8 grid gap-3 pb-6">
            <a
              href={asset(site.links.pdf)}
              target="_blank"
              rel="noopener"
              onClick={() => { setOpen(false); sound.click(); }}
              className="btn-primary w-full"
            >
              Download PDF report
            </a>
            <a
              href={asset(site.links.sim)}
              target="_blank"
              rel="noopener"
              onClick={() => { setOpen(false); sound.click(); }}
              className="btn-secondary w-full"
            >
              Launch full simulation ↗
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
