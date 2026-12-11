/** Four corner brackets drawn from one path, rotated. */
export function Brackets({ className = "" }: { className?: string }) {
  const corner = "M0 12V0h12";
  const pos = [
    "left-0 top-0",
    "right-0 top-0 rotate-90",
    "right-0 bottom-0 rotate-180",
    "left-0 bottom-0 -rotate-90",
  ];
  return (
    <span aria-hidden className={`pointer-events-none absolute -inset-2 ${className}`}>
      {pos.map((p) => (
        <svg key={p} viewBox="0 0 12 12" className={`absolute h-3 w-3 ${p}`} fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d={corner} />
        </svg>
      ))}
    </span>
  );
}
