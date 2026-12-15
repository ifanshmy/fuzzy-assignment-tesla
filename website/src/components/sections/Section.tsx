export function Section({
  id,
  index,
  title,
  lead,
  band = "default",
  children,
}: {
  id: string;
  index: string;
  title: string;
  lead?: string;
  band?: "default" | "surface";
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`relative flex flex-col justify-center border-t border-line py-20 lg:min-h-[calc(100svh-4rem)] lg:py-24 ${
        band === "surface" ? "bg-surface" : "bg-background"
      }`}
    >
      <div className="wrap">
        <div className="grid gap-5 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <p className="font-mono text-eyebrow uppercase text-accent">Section {index}</p>
            <h2
              id={`${id}-title`}
              className="mt-2 font-display text-[2rem] font-semibold leading-[1.06] tracking-[-0.035em] text-foreground sm:text-display"
            >
              {title}
            </h2>
          </div>
          {lead && (
            <div className="lg:col-span-7 lg:pl-6">
              <p className="max-w-[62ch] text-lead text-soft">{lead}</p>
            </div>
          )}
        </div>
        <div className="mt-10 lg:mt-14">{children}</div>
      </div>
    </section>
  );
}
