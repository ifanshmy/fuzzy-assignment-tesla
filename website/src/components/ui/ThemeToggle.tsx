"use client";
import { useSyncExternalStore } from "react";
import { sound } from "@/lib/sound";
import { theme } from "@/lib/theme";

export function ThemeToggle() {
  const t = useSyncExternalStore(theme.subscribe, theme.get, () => "dark" as const);
  const light = t === "light";
  return (
    <button
      type="button"
      onClick={() => { theme.set(light ? "dark" : "light"); sound.click(); }}
      onPointerEnter={() => sound.hover()}
      aria-label={light ? "Switch to dark theme" : "Switch to light theme"}
      title={light ? "Dark theme" : "Light theme"}
      className="grid h-11 w-11 place-items-center rounded-md border border-line text-soft transition-colors duration-150 hover:border-line-strong hover:bg-surface-2 hover:text-foreground active:scale-[0.97]"
    >
      {light ? (
        <svg viewBox="0 0 16 16" className="h-4 w-4" fill="currentColor" aria-hidden>
          <path d="M13.5 9.6A5.5 5.5 0 0 1 6.4 2.5a5.5 5.5 0 1 0 7.1 7.1z" />
        </svg>
      ) : (
        <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
          <circle cx="8" cy="8" r="3" />
          <path d="M8 1v1.5M8 13.5V15M1 8h1.5M13.5 8H15M3 3l1 1M12 12l1 1M3 13l1-1M12 4l1-1" />
        </svg>
      )}
    </button>
  );
}
