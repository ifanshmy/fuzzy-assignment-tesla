"use client";
import { ReactLenis, useLenis } from "lenis/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

// Sections carry large top padding, so land a little past their top edge.
const NAV_OFFSET = 24;

/**
 * Keeps ScrollTrigger in step with Lenis, and makes in-page links behave like
 * real navigation: each click adds a history entry, and the browser's back and
 * forward buttons scroll to the matching section.
 */
function Bridge() {
  const lenis = useLenis(() => ScrollTrigger.update());

  useEffect(() => {
    if (!lenis) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    const go = (hash: string) => {
      const el = hash && hash !== "#" ? document.querySelector<HTMLElement>(hash) : null;
      lenis.scrollTo(el ?? 0, { offset: el ? NAV_OFFSET : 0, immediate: reduce });
    };

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const hash = a.getAttribute("href")!;
      if (hash.length > 1 && !document.querySelector(hash)) return;
      e.preventDefault();
      if (location.hash !== hash) history.pushState(null, "", hash);
      go(hash);
    };
    const onPop = () => go(location.hash);

    document.addEventListener("click", onClick);
    addEventListener("popstate", onPop);
    return () => {
      document.removeEventListener("click", onClick);
      removeEventListener("popstate", onPop);
    };
  }, [lenis]);

  return null;
}

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis root options={{ autoRaf: true, smoothWheel: true, lerp: 0.12 }}>
      <Bridge />
      {children}
    </ReactLenis>
  );
}
