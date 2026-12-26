"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ExternalLink, Globe2, Maximize2 } from "lucide-react";
import { aavoraData } from "@/data/portfolio";
import { useReducedMotionPref } from "@/hooks/useReducedMotion";
import Magnetic from "./Magnetic";
import Lightbox from "./Lightbox";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function AavoraGlobal() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeShot, setActiveShot] = useState(0);
  const [activeCat, setActiveCat] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const reducedMotion = useReducedMotionPref();

  const currentShot = aavoraData.screenshots[activeShot] ?? aavoraData.screenshots[0];

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      gsap.from(".aavora-reveal", {
        y: 30,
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
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      id="aavora-global"
      ref={sectionRef}
      className="relative z-20 w-full bg-stone text-stone-ink py-20 sm:py-24 md:py-32 lg:py-36 overflow-x-clip"
    >
      <div className="mx-auto max-w-[1440px] 2xl:max-w-[1600px] px-4 sm:px-6 md:px-10 lg:px-14">
        {/* Header */}
        <div className="mb-12 md:mb-16 flex flex-col lg:flex-row lg:items-end justify-between gap-6 md:gap-8 border-b border-stone-ink/15 pb-8 md:pb-10">
          <div className="aavora-reveal flex flex-col gap-3 md:gap-4 max-w-3xl">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em]">
              <span className="text-bronze">03 / Featured Venture</span>
              <span className="text-stone-ink/25">—</span>
              <span className="text-stone-muted">{aavoraData.role}</span>
            </div>
            <h2 className="font-display text-[clamp(2.5rem,8vw,7rem)] font-semibold uppercase leading-[0.88] tracking-[-0.04em] text-stone-ink">
              Aavora{" "}
              <span className="font-serif italic font-normal lowercase tracking-[-0.01em] text-bronze">
                global
              </span>
            </h2>
            <p className="inline-flex items-center gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-stone-muted">
              <Globe2 className="h-3.5 w-3.5 text-bronze shrink-0" />
              {aavoraData.origin}
            </p>
          </div>

          <div className="aavora-reveal flex flex-col items-start lg:items-end gap-3">
            <Magnetic>
              <a
                href={aavoraData.url}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="explore"
                className="group inline-flex min-h-[48px] items-center gap-3 bg-stone-ink px-6 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-stone transition-colors duration-300 hover:bg-bronze"
              >
                Visit Aavora Global
                <ExternalLink className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Magnetic>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-stone-muted">
              aavoraglobal.in
            </span>
          </div>
        </div>

        {/* Authentic Screenshots + Category Selector */}
        <div className="aavora-reveal mb-16 md:mb-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Genuine Website Screenshots */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-bronze">
                Live Website Captures
              </span>
              <div className="flex flex-wrap gap-2">
                {aavoraData.screenshots.map((shot, idx) => (
                  <button
                    key={shot.src}
                    type="button"
                    onClick={() => setActiveShot(idx)}
                    className={`min-h-[36px] border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${
                      activeShot === idx
                        ? "border-stone-ink bg-stone-ink text-stone"
                        : "border-stone-ink/20 text-stone-muted hover:border-stone-ink hover:text-stone-ink"
                    }`}
                  >
                    0{idx + 1} · {shot.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setLightboxIdx(activeShot)}
              data-cursor="view"
              className="group relative aspect-[16/10] w-full overflow-hidden border border-stone-ink/15 bg-[#ddd6c9] text-left transition-colors hover:border-bronze"
              aria-label={`Expand ${currentShot.label} screenshot`}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentShot.src}
                  initial={reducedMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={reducedMotion ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="absolute inset-0"
                >
                  <Image
                    src={currentShot.src}
                    alt={currentShot.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  />
                </motion.div>
              </AnimatePresence>

              <span className="absolute right-3 top-3 sm:right-4 sm:top-4 inline-flex items-center gap-1.5 border border-stone-ink/20 bg-stone/90 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-stone-ink backdrop-blur-sm transition-colors group-hover:border-bronze">
                <Maximize2 className="h-3 w-3" />
                <span className="hidden sm:inline">View Full</span>
              </span>
            </button>

            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-stone-muted">
              Captured directly from aavoraglobal.in — authentic live site screens
            </p>
          </div>

          {/* Intro + Focus Categories */}
          <div className="lg:col-span-5 flex flex-col">
            <p className="mb-8 text-base sm:text-lg md:text-xl font-light leading-relaxed text-stone-ink/85">
              {aavoraData.intro}
            </p>

            <div className="border-t border-stone-ink/15">
              {aavoraData.categories.map((cat, idx) => {
                const isSelected = idx === activeCat;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCat(idx)}
                    className="group w-full border-b border-stone-ink/15 py-4 sm:py-5 text-left transition-colors"
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <div className="flex items-baseline gap-3 sm:gap-4">
                        <span
                          className={`font-mono text-[10px] tracking-[0.2em] ${
                            isSelected ? "text-bronze" : "text-stone-muted"
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <span
                          className={`font-display text-xl sm:text-2xl md:text-3xl font-medium tracking-[-0.025em] transition-colors ${
                            isSelected
                              ? "text-stone-ink"
                              : "text-stone-ink/55 group-hover:text-stone-ink"
                          }`}
                        >
                          {cat.title}
                        </span>
                      </div>
                      <span
                        className={`h-2 w-2 shrink-0 rounded-full transition-colors ${
                          isSelected
                            ? "bg-bronze"
                            : "bg-transparent border border-stone-ink/25"
                        }`}
                      />
                    </div>
                    {isSelected && (
                      <motion.p
                        initial={reducedMotion ? false : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        transition={{ duration: 0.25 }}
                        className="mt-2.5 pl-7 sm:pl-8 text-sm md:text-base font-light leading-relaxed text-stone-ink/75"
                      >
                        {cat.description}
                      </motion.p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Business Model, Responsibilities & Market Focus */}
        <div className="aavora-reveal grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 border-t border-stone-ink/15 pt-10 md:pt-12">
          <div className="flex flex-col gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-bronze">
              Business Model
            </span>
            <p className="text-sm md:text-base font-light leading-relaxed text-stone-ink/85">
              {aavoraData.businessModel}
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-bronze">
              My Responsibilities
            </span>
            <ul className="flex flex-col gap-2.5">
              {aavoraData.responsibilities.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm md:text-base font-light leading-relaxed text-stone-ink/85"
                >
                  <span className="mt-2.5 h-px w-3 shrink-0 bg-bronze" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-bronze">
              International Market Focus
            </span>
            <ul className="flex flex-col gap-2.5">
              {aavoraData.marketFocus.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm md:text-base font-light leading-relaxed text-stone-ink/85"
                >
                  <span className="mt-2.5 h-px w-3 shrink-0 bg-bronze" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <Lightbox
        images={aavoraData.screenshots}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={(idx) => setLightboxIdx(idx)}
        liveUrl={aavoraData.url}
      />
    </section>
  );
}
