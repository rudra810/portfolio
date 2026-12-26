"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ExternalLink, Maximize2, Sparkles } from "lucide-react";
import {
  otherProjects,
  zariyaData,
  type ProjectScreenshot,
} from "@/data/portfolio";
import { useReducedMotionPref } from "@/hooks/useReducedMotion";
import Lightbox from "./Lightbox";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function WorkShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackWrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotionPref();

  const [lightboxState, setLightboxState] = useState<{
    images: ProjectScreenshot[];
    url?: string;
  } | null>(null);

  useGSAP(
    () => {
      if (reducedMotion || !trackWrapperRef.current || !trackRef.current) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const track = trackRef.current;
        if (!track) return;

        const getScrollAmount = () =>
          Math.max(0, track.scrollWidth - window.innerWidth + 112);

        gsap.to(track, {
          x: () => -getScrollAmount(),
          ease: "none",
          scrollTrigger: {
            trigger: trackWrapperRef.current,
            start: "top top",
            end: () => `+=${getScrollAmount() + 260}`,
            pin: true,
            scrub: 0.7,
            invalidateOnRefresh: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative z-20 w-full border-t border-ivory/10 bg-charcoal text-ivory overflow-x-clip"
    >
      <div
        ref={trackWrapperRef}
        className="relative lg:min-h-screen lg:flex lg:flex-col lg:justify-center py-20 sm:py-24 lg:py-16"
      >
        {/* Top Header */}
        <div className="mx-auto mb-10 sm:mb-12 lg:mb-14 flex w-full max-w-[1440px] 2xl:max-w-[1600px] flex-col md:flex-row md:items-end justify-between gap-4 px-4 sm:px-6 md:px-10 lg:px-14">
          <div className="flex flex-col gap-3">
            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-sage">
              04 / Creative &amp; Selected Work
            </span>
            <h2 className="font-display text-[clamp(2.1rem,5.5vw,4.75rem)] font-semibold uppercase leading-[0.9] tracking-[-0.04em]">
              Zariya{" "}
              <span className="font-serif italic font-normal lowercase text-sage">
                &amp;
              </span>{" "}
              builds.
            </h2>
          </div>
          <p className="hidden lg:block font-mono text-[10px] uppercase tracking-[0.2em] text-ivory-muted">
            Scroll to glide horizontally →
          </p>
        </div>

        {/* Track: vertical stack on mobile/tablet, smooth horizontal scroll on desktop */}
        <div
          ref={trackRef}
          className="flex flex-col lg:flex-row gap-6 lg:gap-8 px-4 sm:px-6 md:px-10 lg:px-14 lg:w-max"
        >
          {/* Dedicated Card: Zariya Clothing Experience */}
          <article className="w-full lg:w-[460px] xl:w-[500px] shrink-0 border border-ivory/14 bg-charcoal-soft p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between gap-2 border-b border-ivory/10 pb-3.5 font-mono text-[10px] uppercase tracking-[0.18em]">
                <span className="text-sage">Experience</span>
                <span className="text-ivory-muted">Brand &amp; Ops</span>
              </div>

              <div className="flex flex-col gap-1.5">
                <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold uppercase tracking-[-0.03em] text-ivory">
                  {zariyaData.company}
                </h3>
                <p className="font-serif italic text-lg sm:text-xl text-sage">
                  {zariyaData.role}
                </p>
              </div>

              <p className="text-sm md:text-base font-light leading-relaxed text-ivory/80">
                {zariyaData.summary}
              </p>

              <ul className="flex flex-col gap-2.5 pt-1">
                {zariyaData.contributions.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm font-light text-ivory/80"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center justify-between border-t border-ivory/10 pt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-ivory-muted">
              <span>Graphics · Brand · Management</span>
              <Sparkles className="h-3.5 w-3.5 text-sage shrink-0" />
            </div>
          </article>

          {/* Verified Technical Projects with Authentic Live Screenshots */}
          {otherProjects.map((project) => (
            <article
              key={project.id}
              className="group w-full lg:w-[460px] xl:w-[500px] shrink-0 border border-ivory/14 bg-charcoal-soft p-5 sm:p-7 flex flex-col justify-between gap-6 transition-all duration-300 hover:border-sage/55"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between gap-2 border-b border-ivory/10 pb-3 font-mono text-[10px] uppercase tracking-[0.18em]">
                  <span className="text-sage">Project {project.id}</span>
                  <span className="text-ivory-muted truncate">{project.category}</span>
                </div>

                {project.screenshot ? (
                  <button
                    type="button"
                    data-cursor="view"
                    onClick={() =>
                      setLightboxState({
                        images: [project.screenshot!],
                        url: project.url,
                      })
                    }
                    className="relative aspect-[16/10] w-full overflow-hidden border border-ivory/10 bg-charcoal text-left"
                    aria-label={`Open full screenshot of ${project.title}`}
                  >
                    <Image
                      src={project.screenshot.src}
                      alt={project.screenshot.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 460px"
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 border border-ivory/25 bg-charcoal/80 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-ivory backdrop-blur-sm">
                      <Maximize2 className="h-2.5 w-2.5" />
                      Expand
                    </span>
                  </button>
                ) : (
                  <div className="flex aspect-[16/10] w-full items-center justify-center border border-dashed border-ivory/15 bg-charcoal px-4 text-center">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ivory-muted">
                      No live deployment screenshot available
                    </span>
                  </div>
                )}

                <div className="flex flex-col gap-1">
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold uppercase tracking-[-0.03em] text-ivory">
                    {project.title}
                  </h3>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-sage/90">
                    {project.role}
                  </span>
                </div>

                <p className="text-sm font-light leading-relaxed text-ivory/80">
                  {project.description}
                </p>

                <ul className="flex flex-col gap-1.5">
                  {project.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 text-xs text-ivory/75"
                    >
                      <span className="mt-1.5 h-px w-2.5 shrink-0 bg-sage" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="border border-ivory/12 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-ivory-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-ivory/10 pt-4">
                {project.url ? (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ivory group-hover:text-sage transition-colors"
                  >
                    Open Live Project
                    <ExternalLink className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                ) : (
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ivory-muted">
                    {project.statusNote}
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      <Lightbox
        images={lightboxState?.images ?? []}
        activeIndex={lightboxState ? 0 : null}
        onClose={() => setLightboxState(null)}
        onChangeIndex={() => {}}
        liveUrl={lightboxState?.url}
      />
    </section>
  );
}
