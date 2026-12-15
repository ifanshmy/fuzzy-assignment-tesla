"use client";
import { useSyncExternalStore } from "react";
import { sound } from "@/lib/sound";

export function SoundToggle() {
  const on = useSyncExternalStore(sound.subscribe, () => sound.on, () => true);
  return (
    <button
      type="button"
      onClick={() => sound.set(!on)}
      aria-pressed={on}
      aria-label={on ? "Turn sound effects off" : "Turn sound effects on"}
      className="group flex h-8 items-center whitespace-nowrap gap-2 rounded-full border border-line px-3 text-xs text-soft transition-colors duration-150 ease-entrance hover:border-line-strong hover:text-foreground"
    >
      <span aria-hidden className="flex h-3 items-end gap-[2px]">
        {[0.5, 1, 0.7, 0.35].map((hgt, i) => (
          <span
            key={i}
            className={`w-[2px] bg-current ${on ? "animate-[eq_900ms_ease-in-out_infinite]" : ""}`}
            style={{ height: on ? `${hgt * 100}%` : "2px", animationDelay: `${i * 120}ms` }}
          />
        ))}
      </span>
      <span className="hidden sm:inline">{on ? "Sound" : "Muted"}</span>
    </button>
  );
}
