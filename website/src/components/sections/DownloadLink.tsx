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
      className="group flex items-center justify-between border-b border-line py-4 text-[1.05rem] transition-colors duration-150 ease-entrance hover:text-accent"
    >
      {label}
      <span aria-hidden className="transition-transform duration-200 ease-entrance group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
    </a>
  );
}
