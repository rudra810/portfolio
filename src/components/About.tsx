"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { aboutData } from "@/data/portfolio";
import { useReducedMotionPref } from "@/hooks/useReducedMotion";
import PortraitFrame from "./PortraitFrame";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotionPref();

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      gsap.from(".about-reveal", {
        y: 32,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        if (imgRef.current) {
          gsap.fromTo(
            imgRef.current,
            { y: 20 },
            {
              y: -20,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.5,
              },
            }
          );
        }
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative z-10 w-full border-t border-ivory/10 bg-charcoal py-20 sm:py-24 md:py-32 lg:py-36 overflow-x-clip"
    >
      <div className="mx-auto max-w-[1440px] 2xl:max-w-[1600px] px-4 sm:px-6 md:px-10 lg:px-14">
        {/* Section Header */}
        <div className="mb-12 md:mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-ivory/10 pb-8">
          <div className="about-reveal flex flex-col gap-3">
            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-sage">
              01 / About
            </span>
            <h2 className="font-display text-[clamp(2.1rem,6vw,5.25rem)] font-semibold uppercase leading-[0.92] tracking-[-0.04em] text-ivory">
              Engineering{" "}
              <span className="font-serif italic font-normal lowercase text-sage tracking-[-0.01em]">
                meets
              </span>{" "}
              entrepreneurship.
            </h2>
          </div>
          <p className="about-reveal font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-ivory-muted md:text-right">
            Product Thinking · Code · Business
          </p>
        </div>

        {/* Main Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Portrait Column — intentionally framed to keep photo.png sharp */}
          <div className="lg:col-span-4 flex flex-col items-start gap-6">
            <div ref={imgRef} className="about-reveal w-full max-w-[260px] sm:max-w-[290px] lg:max-w-[310px]">
              <PortraitFrame
                label="RUDRAPRATAP"
                sublabel="UPES · 2024–2028"
              />
            </div>

            <div className="about-reveal w-full max-w-[310px] border-t border-ivory/12 pt-5 flex flex-col gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-sage">
                Quick Profile
              </span>
              <p className="text-sm font-light text-ivory/80 leading-relaxed">
                Building software products, multi-tenant platforms, and cross-border ventures out of Dehradun, India.
              </p>
            </div>
          </div>

          {/* Copy + Education + Roles Column */}
          <div className="lg:col-span-8 flex flex-col gap-10 md:gap-12">
            <div className="about-reveal flex flex-col gap-5">
              {aboutData.paragraphs.map((text, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? "font-display text-xl sm:text-2xl md:text-4xl font-medium leading-[1.2] tracking-[-0.025em] text-ivory"
                      : "text-sm sm:text-base md:text-lg font-light leading-relaxed text-ivory/80 max-w-2xl"
                  }
                >
                  {text}
                </p>
              ))}
            </div>

            {/* Education Block */}
            <div className="about-reveal border-y border-ivory/12 py-7 md:py-8 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-4 items-baseline">
              <span className="sm:col-span-3 font-mono text-[10px] uppercase tracking-[0.22em] text-sage">
                Education
              </span>
              <div className="sm:col-span-9 flex flex-col gap-1.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg sm:text-xl md:text-2xl font-medium text-ivory">
                    {aboutData.education.institution}
                  </h3>
                  <span className="font-mono text-xs tracking-[0.16em] text-ivory-muted">
                    {aboutData.education.period}
                  </span>
                </div>
                <p className="text-sm md:text-base text-ivory/85">
                  {aboutData.education.degree} — {aboutData.education.specialization}
                </p>
                <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-ivory-muted">
                  {aboutData.education.minor}
                </p>
              </div>
            </div>

            {/* Experience Snapshot */}
            <div className="about-reveal flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-sage">
                  Roles &amp; Experience
                </span>
                <a
                  href="#timeline"
                  className="font-mono text-[10px] uppercase tracking-[0.18em] text-ivory-muted hover:text-sage transition-colors"
                >
                  View full timeline ↓
                </a>
              </div>
              <div className="divide-y divide-ivory/10 border-t border-b border-ivory/10">
                {aboutData.experienceSummary.map((item) => (
                  <div
                    key={`${item.org}-${item.role}`}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-3.5 transition-colors hover:bg-ivory/[0.025] px-1"
                  >
                    <span className="font-medium text-sm md:text-base text-ivory">
                      {item.org}
                    </span>
                    <span className="font-mono text-[10px] md:text-[11px] uppercase tracking-[0.16em] text-ivory-muted">
                      {item.role}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
