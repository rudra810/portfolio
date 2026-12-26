"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ExternalLink } from "lucide-react";
import { timelineEntries } from "@/data/portfolio";
import { useReducedMotionPref } from "@/hooks/useReducedMotion";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function Timeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const spineRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotionPref();

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      if (spineRef.current) {
        gsap.fromTo(
          spineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 65%",
              end: "bottom 80%",
              scrub: 0.4,
            },
          }
        );
      }

      gsap.from(".timeline-item", {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 72%",
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      id="timeline"
      ref={sectionRef}
      className="relative z-20 w-full border-t border-ivory/10 bg-charcoal py-24 md:py-36 overflow-x-clip"
    >
      <div className="mx-auto max-w-[1440px] 2xl:max-w-[1600px] px-4 sm:px-6 md:px-10 lg:px-14">
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-ivory/12 pb-8">
          <div className="flex flex-col gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-sage">
              06 / Experience Timeline
            </span>
            <h2 className="font-display text-[clamp(2.4rem,6vw,5rem)] font-semibold uppercase leading-[0.9] tracking-[-0.04em] text-ivory">
              From builder{" "}
              <span className="font-serif italic font-normal lowercase text-sage">
                to
              </span>{" "}
              founder.
            </h2>
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ivory-muted">
            Roles across product, engineering, creative &amp; operations
          </p>
        </div>

        {/* Scroll-driven Timeline Spine */}
        <div className="relative pl-8 md:pl-14">
          <div
            aria-hidden="true"
            className="absolute left-2 md:left-4 top-2 bottom-2 w-px bg-ivory/12"
          />
          <div
            ref={spineRef}
            aria-hidden="true"
            className="absolute left-2 md:left-4 top-2 bottom-2 w-px origin-top bg-sage"
          />

          <div className="flex flex-col divide-y divide-ivory/10">
            {timelineEntries.map((entry) => (
              <div
                key={`${entry.organization}-${entry.role}`}
                className="timeline-item relative py-8 md:py-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline"
              >
                {/* Node dot */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[27px] md:-left-[43px] top-10 h-2.5 w-2.5 rounded-full border border-sage bg-charcoal"
                />

                <div className="md:col-span-3 flex flex-col gap-1">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-sage">
                    {entry.index} / {entry.type}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ivory-muted">
                    {entry.period ?? entry.phase}
                  </span>
                </div>

                <div className="md:col-span-4 flex flex-col gap-1">
                  <h3 className="font-display text-2xl md:text-3xl font-medium tracking-[-0.02em] text-ivory flex items-center gap-2">
                    {entry.organization}
                    {entry.url && (
                      <a
                        href={entry.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${entry.organization}`}
                        className="text-ivory-muted hover:text-sage transition-colors"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </h3>
                  <p className="font-serif italic text-lg text-ivory/80">
                    {entry.role}
                  </p>
                </div>

                <p className="md:col-span-5 text-sm md:text-base font-light leading-relaxed text-ivory/78">
                  {entry.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
