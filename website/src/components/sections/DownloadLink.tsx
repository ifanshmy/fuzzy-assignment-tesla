"use client";
import { sound } from "@/lib/sound";

export function DownloadLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      onPointerEnter={() => sound.hover()}
      onClick={() => sound.click()}
      className="group flex min-h-12 items-center justify-between border-b border-line py-3 text-base text-foreground transition-colors duration-150 hover:text-accent"
    >
      <span className="link-underline">{label}</span>
      <span
        aria-hidden
        className="font-mono text-sm text-muted transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
      >
        ↗
      </span>
    </a>
  );
}
