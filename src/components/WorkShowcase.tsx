"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ExternalLink, Sparkles } from "lucide-react";
import { otherProjects, zariyaData } from "@/data/portfolio";
import { useReducedMotionPref } from "@/hooks/useReducedMotion";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function WorkShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackWrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotionPref();

  useGSAP(
    () => {
      if (reducedMotion || !trackWrapperRef.current || !trackRef.current) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const track = trackRef.current;
        if (!track) return;

        const getScrollAmount = () =>
          Math.max(0, track.scrollWidth - window.innerWidth + 120);

        gsap.to(track, {
          x: () => -getScrollAmount(),
          ease: "none",
          scrollTrigger: {
            trigger: trackWrapperRef.current,
            start: "top top",
            end: () => `+=${getScrollAmount() + 300}`,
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
      {/* Desktop Horizontal Scroll Showcase + Mobile Clean Vertical Stack */}
      <div
        ref={trackWrapperRef}
        className="relative lg:min-h-screen lg:flex lg:flex-col lg:justify-center py-24 lg:py-16"
      >
        {/* Top Header */}
        <div className="mx-auto mb-12 lg:mb-14 flex w-full max-w-[1440px] flex-col md:flex-row md:items-end justify-between gap-4 px-5 md:px-10 lg:px-14">
          <div className="flex flex-col gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-sage">
              04 / Creative &amp; Selected Work
            </span>
            <h2 className="font-display text-[clamp(2.4rem,5.5vw,4.75rem)] font-semibold uppercase leading-[0.9] tracking-[-0.04em]">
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

        {/* Track */}
        <div
          ref={trackRef}
          className="flex flex-col lg:flex-row gap-6 lg:gap-8 px-5 md:px-10 lg:px-14 lg:w-max"
        >
          {/* Dedicated Card: Zariya Clothing Experience */}
          <article className="w-full lg:w-[540px] shrink-0 border border-ivory/14 bg-charcoal-soft p-7 md:p-10 flex flex-col justify-between gap-8 min-h-[420px]">
            <div className="flex flex-col gap-5">
              <div className="flex items-center justify-between border-b border-ivory/10 pb-4 font-mono text-[10px] uppercase tracking-[0.2em]">
                <span className="text-sage">Experience Showcase</span>
                <span className="text-ivory-muted">Brand &amp; Ops</span>
              </div>

              <div className="flex flex-col gap-2">
                <h3 className="font-display text-3xl md:text-5xl font-semibold uppercase tracking-[-0.03em] text-ivory">
                  {zariyaData.company}
                </h3>
                <p className="font-serif italic text-xl text-sage">
                  {zariyaData.role}
                </p>
              </div>

              <p className="text-sm md:text-base font-light leading-relaxed text-ivory/80">
                {zariyaData.summary}
              </p>

              <ul className="flex flex-col gap-2.5 pt-2">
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

            <div className="flex items-center justify-between border-t border-ivory/10 pt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-ivory-muted">
              <span>Graphics · Brand Visuals · Management</span>
              <Sparkles className="h-3.5 w-3.5 text-sage" />
            </div>
          </article>

          {/* Verified Technical Projects from Repository */}
          {otherProjects.map((project) => (
            <article
              key={project.id}
              data-cursor={project.url ? "view" : undefined}
              className="group w-full lg:w-[480px] shrink-0 border border-ivory/14 bg-charcoal-soft p-7 md:p-10 flex flex-col justify-between gap-8 min-h-[420px] transition-colors duration-300 hover:border-sage/50"
            >
              <div className="flex flex-col gap-5">
                <div className="flex items-center justify-between border-b border-ivory/10 pb-4 font-mono text-[10px] uppercase tracking-[0.2em]">
                  <span className="text-sage">Project {project.id}</span>
                  <span className="text-ivory-muted">{project.category}</span>
                </div>

                {/* Minimal typographic visual plate */}
                <div className="relative flex h-32 items-center justify-center overflow-hidden border border-ivory/10 bg-[#111310]">
                  <span
                    aria-hidden="true"
                    className="font-display text-6xl md:text-7xl font-bold uppercase tracking-[-0.06em] text-ivory/[0.07] select-none transition-transform duration-500 group-hover:scale-105"
                  >
                    {project.id === "01"
                      ? "Aa"
                      : project.id === "02"
                        ? "PLAY"
                        : "33%"}
                  </span>
                  <div className="ambient-sage absolute inset-0 opacity-40" />
                </div>

                <h3 className="font-display text-3xl md:text-4xl font-semibold uppercase tracking-[-0.03em] text-ivory">
                  {project.title}
                </h3>

                <p className="text-sm md:text-base font-light leading-relaxed text-ivory/80">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="border border-ivory/12 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-ivory-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-ivory/10 pt-5">
                {project.url ? (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-ivory group-hover:text-sage transition-colors"
                  >
                    Open Live Project
                    <ExternalLink className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                ) : (
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ivory-muted">
                    {project.statusNote}
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
