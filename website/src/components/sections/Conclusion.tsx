import { asset, conclusion, site } from "@/content/site";
import { DownloadLink } from "./DownloadLink";
import { Section } from "./Section";

export function Conclusion() {
  return (
    <>
      <Section id="conclusion" index={conclusion.index} title={conclusion.title}>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-[1.375rem] leading-[1.5] tracking-[-0.01em] text-soft">{conclusion.text}</p>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="text-xs text-muted">Files</p>
            <ul className="mt-3">
              {conclusion.downloads.map((dl) => (
                <li key={dl.key}>
                  <DownloadLink href={asset(site.links[dl.key])} label={dl.label} />
                </li>
              ))}
              <li>
                <DownloadLink href={site.repo} label="GitHub repository" />
              </li>
            </ul>
          </div>
        </div>
      </Section>
      <footer id="end" className="mx-auto max-w-[90rem] px-5 pb-10 pt-16 lg:px-10">
        <p className="text-[3.5rem] font-medium leading-[0.95] tracking-[-0.045em] text-foreground sm:text-[6rem] lg:text-[9rem]">
          {conclusion.closing}
        </p>
        <div className="mt-12 flex flex-wrap justify-between gap-4 border-t border-line pt-6 text-xs text-muted">
          <span>{site.course}</span>
          <span>{conclusion.footer}</span>
        </div>
      </footer>
    </>
  );
}
