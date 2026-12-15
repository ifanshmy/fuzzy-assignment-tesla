"use client";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { asset, hero, site } from "@/content/site";
import { sound } from "@/lib/sound";
import { Brackets } from "../ui/Brackets";

/**
 * The live 3D simulation. A shield sits on top until the visitor clicks, so the
 * page keeps scrolling normally (the simulation uses the wheel to zoom).
 */
export function SimFrame() {
  const [active, setActive] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);

  // The iframe can finish loading before hydration, so onLoad never fires.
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
    <div className="relative" onPointerLeave={() => setActive(false)}>
      <div className="relative">
      <Brackets className="text-accent/70" />
      <div className="relative h-[min(80vh,56vw)] min-h-[26rem] overflow-hidden rounded-[0.375rem] border border-line bg-surface short:h-[85vh]">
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
            Loading simulation…
          </div>
        )}
        <AnimatePresence>
          {!active && (
            <motion.button
              type="button"
              onClick={engage}
              onPointerEnter={() => sound.hover()}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="group absolute inset-0 grid cursor-pointer place-items-center bg-background/10"
              aria-label={`${hero.simShield}. ${hero.simShieldHint}`}
            >
              <span className="flex items-center gap-3 rounded-full border border-foreground/20 bg-background/80 py-2 pl-2 pr-5 font-mono text-eyebrow uppercase text-foreground transition-transform duration-200 ease-entrance group-hover:scale-105">
                <span className="relative grid h-7 w-7 place-items-center rounded-full bg-accent text-background">
                  <span className="absolute inset-0 animate-ping rounded-full bg-accent/50" />
                  <svg viewBox="0 0 16 16" className="relative h-3 w-3" fill="currentColor"><path d="M4 2.5v11l9-5.5z" /></svg>
                </span>
                {hero.simShield}
              </span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>
      </div>
      <p className="mt-3 font-mono text-eyebrow uppercase text-muted">{hero.simShieldHint}</p>
    </div>
  );
}
