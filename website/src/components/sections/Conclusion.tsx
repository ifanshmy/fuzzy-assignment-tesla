import { asset, conclusion, site } from "@/content/site";
import { DownloadLink } from "./DownloadLink";
import { Section } from "./Section";

export function Conclusion() {
  return (
    <>
      <Section id="conclusion" index={conclusion.index} title={conclusion.title} band="default">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-display text-[1.375rem] leading-[1.45] tracking-[-0.015em] text-foreground sm:text-[1.625rem]">
              {conclusion.text}
            </p>
          </div>
          <div className="rounded-md border border-line bg-surface p-5 sm:p-6 lg:col-span-5">
            <p className="font-mono text-eyebrow uppercase text-accent">Project artefacts</p>
            <ul className="mt-3">
              {conclusion.downloads.map((dl) => (
                <li key={dl.key}>
                  <DownloadLink href={asset(site.links[dl.key])} label={dl.label} />
                </li>
              ))}
              <li>
                <DownloadLink href={site.repo} label="Inspect GitHub repository" />
              </li>
            </ul>
          </div>
        </div>
      </Section>

      <footer id="end" className="border-t border-line bg-surface pt-16 pb-12">
        <div className="wrap">
          <p className="font-display text-[3rem] font-semibold leading-[0.94] tracking-[-0.045em] text-foreground sm:text-[5.5rem] lg:text-[7.5rem]">
            Steer by <span className="text-accent">degrees.</span>
          </p>
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 font-mono text-eyebrow uppercase text-muted">
            <span>{site.course}</span>
            <span>{conclusion.footer}</span>
          </div>
        </div>
      </footer>
    </>
  );
}
