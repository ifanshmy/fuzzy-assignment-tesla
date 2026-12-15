"use client";
import { useEffect, useRef, useState } from "react";
import { asset, hero, site } from "@/content/site";
import { sound } from "@/lib/sound";

/**
 * The live 3D simulation. A shield sits on top until the visitor clicks, so the
 * page keeps scrolling normally (the simulation uses the wheel to zoom).
 */
export function SimFrame() {
  const [active, setActive] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (frame.current?.contentDocument?.readyState === "complete") setLoaded(true);
  }, []);

  const startSimSound = () => {
    const win = frame.current?.contentWindow as (Window & { startSimSound?: () => void }) | null;
    if (!win) return;
    try {
      if (typeof win.startSimSound === "function") {
        win.startSimSound();
        return;
      }
    } catch {
      // Fall back to postMessage if direct access is unavailable.
    }
    win.postMessage({ type: "sim:start-sound" }, window.location.origin);
  };

  const engage = () => {
    setActive(true);
    sound.engage();
    startSimSound();
    frame.current?.focus();
  };

  return (
    <div
      className="relative h-full min-h-[20rem] w-full overflow-hidden rounded-md border border-line bg-surface"
      onPointerLeave={() => setActive(false)}
    >
      <iframe
        ref={frame}
        src={asset(site.links.sim)}
        title="Live 3D simulation of the fuzzy steering controller"
        className="absolute inset-0 h-full w-full"
        onLoad={() => setLoaded(true)}
        allow="fullscreen; autoplay"
        allowFullScreen
      />
      {!loaded && (
        <div className="absolute inset-0 grid place-items-center bg-surface font-mono text-eyebrow uppercase text-muted">
          Loading 3D simulation…
        </div>
      )}
      {!active && (
        <button
          type="button"
          onClick={engage}
          onPointerEnter={() => sound.hover()}
          className="group absolute inset-0 grid cursor-pointer place-items-center bg-background/15 transition-colors duration-200 hover:bg-background/5"
          aria-label={`${hero.simShield}. ${hero.simShieldHint}`}
        >
          <span className="inline-flex min-h-12 items-center gap-3 rounded-md border border-foreground/25 bg-background/90 px-4 py-2 font-mono text-xs font-medium uppercase tracking-[0.08em] text-foreground shadow-lg backdrop-blur-sm transition-transform duration-150 group-hover:-translate-y-0.5 group-active:translate-y-px group-active:scale-[0.985]">
            <span className="grid h-6 w-6 place-items-center rounded-xs bg-accent text-accent-ink">
              <svg viewBox="0 0 16 16" className="h-3 w-3" fill="currentColor" aria-hidden>
                <path d="M4 2.5v11l9-5.5z" />
              </svg>
            </span>
            {hero.simShield}
          </span>
        </button>
      )}
    </div>
  );
}
