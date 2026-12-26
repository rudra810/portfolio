import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import {
  aboutData,
  allSkills,
  siteConfig,
  timelineEntries,
} from "@/data/portfolio";
import ResumeActions from "@/components/ResumeActions";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume of ${siteConfig.name} — ${siteConfig.identity}.`,
};

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-charcoal text-ivory py-12 px-5 md:py-16 md:px-10 print:bg-white print:text-black print:py-6">
      <article className="mx-auto max-w-4xl">
        <ResumeActions />

        <header className="border-b border-ivory/15 pb-8 print:border-black/20">
          <h1 className="font-display text-4xl md:text-5xl font-semibold uppercase tracking-[-0.03em]">
            {siteConfig.name}
          </h1>
          <p className="mt-2 font-mono text-xs uppercase tracking-[0.18em] text-sage print:text-neutral-700">
            {siteConfig.identity}
          </p>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ivory/80 print:text-neutral-800">
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            <a href={siteConfig.phoneHref}>{siteConfig.phone}</a>
            <span>{siteConfig.location}</span>
            <a
              href={siteConfig.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-sage"
            >
              LinkedIn <ExternalLink className="h-3 w-3" />
            </a>
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-sage"
            >
              GitHub <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </header>

        <section className="py-8 border-b border-ivory/15 print:border-black/20">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.22em] text-sage print:text-neutral-600 mb-4">
            Profile
          </h2>
          <p className="text-base leading-relaxed text-ivory/85 print:text-neutral-900">
            {aboutData.paragraphs.join(" ")}
          </p>
        </section>

        <section className="py-8 border-b border-ivory/15 print:border-black/20">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.22em] text-sage print:text-neutral-600 mb-5">
            Experience &amp; Ventures
          </h2>
          <div className="flex flex-col gap-6">
            {timelineEntries
              .filter((e) => e.type !== "Education")
              .map((entry) => (
                <div key={`${entry.organization}-${entry.role}`}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-xl font-medium">
                      {entry.role} — {entry.organization}
                    </h3>
                    {entry.url && (
                      <a
                        href={entry.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-[10px] uppercase tracking-[0.16em] text-sage print:text-neutral-600 inline-flex items-center gap-1"
                      >
                        Website <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-ivory/80 print:text-neutral-800">
                    {entry.description}
                  </p>
                </div>
              ))}
          </div>
        </section>

        <section className="py-8 border-b border-ivory/15 print:border-black/20">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.22em] text-sage print:text-neutral-600 mb-4">
            Education
          </h2>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-display text-xl font-medium">
              {aboutData.education.institution}
            </h3>
            <span className="font-mono text-xs text-ivory-muted print:text-neutral-600">
              {aboutData.education.period}
            </span>
          </div>
          <p className="mt-1 text-sm text-ivory/85 print:text-neutral-800">
            {aboutData.education.degree} — {aboutData.education.specialization}
          </p>
          <p className="mt-0.5 text-sm text-ivory/75 print:text-neutral-700">
            {aboutData.education.minor}
          </p>
        </section>

        <section className="pt-8">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.22em] text-sage print:text-neutral-600 mb-4">
            Technical Expertise
          </h2>
          <p className="text-sm leading-relaxed text-ivory/85 print:text-neutral-800">
            {allSkills.join(" · ")}
          </p>
        </section>
      </article>
    </div>
  );
}
