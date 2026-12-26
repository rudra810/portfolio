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
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });

      if (imgRef.current) {
        gsap.fromTo(
          imgRef.current,
          { y: 28 },
          {
            y: -28,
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
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative z-10 w-full border-t border-ivory/10 bg-charcoal py-24 md:py-36 overflow-x-clip"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        {/* Section Header */}
        <div className="mb-14 md:mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-ivory/10 pb-8">
          <div className="about-reveal flex flex-col gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-sage">
              01 / About
            </span>
            <h2 className="font-display text-[clamp(2.5rem,6vw,5.25rem)] font-semibold uppercase leading-[0.92] tracking-[-0.04em] text-ivory">
              Engineering{" "}
              <span className="font-serif italic font-normal lowercase text-sage tracking-[-0.01em]">
                meets
              </span>{" "}
              entrepreneurship.
            </h2>
          </div>
          <p className="about-reveal font-mono text-[11px] uppercase tracking-[0.18em] text-ivory-muted md:text-right">
            Product Thinking · Code · Business
          </p>
        </div>

        {/* Main Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Portrait Column */}
          <div className="lg:col-span-5">
            <div ref={imgRef} className="about-reveal">
              <PortraitFrame
                className="aspect-[4/5] w-full"
                label="RUDRAPRATAP S. RATHORE"
                sublabel="UPES · 2024–2028"
              />
              <div className="mt-4 flex items-center justify-between border-t border-ivory/10 pt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-ivory-muted">
                <span>B.Tech CSE · Graphics &amp; Gaming</span>
                <span className="text-sage">Dehradun</span>
              </div>
            </div>
          </div>

          {/* Copy + Education + Roles Column */}
          <div className="lg:col-span-7 flex flex-col gap-12">
            <div className="about-reveal flex flex-col gap-5">
              {aboutData.paragraphs.map((text, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? "font-display text-2xl md:text-4xl font-medium leading-[1.18] tracking-[-0.025em] text-ivory"
                      : "text-base md:text-lg font-light leading-relaxed text-ivory/80 max-w-2xl"
                  }
                >
                  {text}
                </p>
              ))}
            </div>

            {/* Education Block */}
            <div className="about-reveal border-y border-ivory/12 py-8 grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline">
              <span className="sm:col-span-3 font-mono text-[10px] uppercase tracking-[0.22em] text-sage">
                Education
              </span>
              <div className="sm:col-span-9 flex flex-col gap-1.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl md:text-2xl font-medium text-ivory">
                    {aboutData.education.institution}
                  </h3>
                  <span className="font-mono text-xs tracking-[0.16em] text-ivory-muted">
                    {aboutData.education.period}
                  </span>
                </div>
                <p className="text-sm md:text-base text-ivory/85">
                  {aboutData.education.degree} — {aboutData.education.specialization}
                </p>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ivory-muted">
                  {aboutData.education.minor}
                </p>
              </div>
            </div>

            {/* Experience Snapshot */}
            <div className="about-reveal flex flex-col gap-4">
              <div className="flex items-center justify-between">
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
