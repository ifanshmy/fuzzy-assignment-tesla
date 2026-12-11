import { asset, conclusion, site } from "@/content/site";
import { SplitText } from "../motion/SplitText";
import { Reveal } from "../motion/Reveal";
import { Section } from "./Section";
import { DownloadLink } from "./DownloadLink";

export function Conclusion() {
  return (
    <>
      <Section id="conclusion" index={conclusion.index} title={conclusion.title}>
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="text-[1.375rem] leading-[1.5] tracking-[-0.01em] text-soft">{conclusion.text}</p>
          </Reveal>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="font-mono text-eyebrow uppercase text-muted">Files</p>
            <ul className="mt-3">
              {conclusion.downloads.map((dl) => (
                <li key={dl.key}><DownloadLink href={asset(site.links[dl.key])} label={dl.label} /></li>
              ))}
              <li><DownloadLink href={site.repo} label="GitHub repository" /></li>
            </ul>
          </div>
        </div>
      </Section>
      <footer id="end" className="mx-auto max-w-[90rem] px-5 pb-10 pt-16 lg:px-10">
        <p className="text-[3.5rem] leading-[0.95] tracking-[-0.05em] sm:text-[6rem] lg:text-[9rem]">
          <SplitText text={conclusion.closing} accentLast />
        </p>
        <div className="mt-12 flex flex-wrap justify-between gap-4 border-t border-line pt-6 font-mono text-eyebrow uppercase text-muted">
          <span>{site.course}</span>
          <span>{conclusion.footer}</span>
        </div>
      </footer>
    </>
  );
}
