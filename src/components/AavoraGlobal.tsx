"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ExternalLink, Globe2 } from "lucide-react";
import { aavoraData } from "@/data/portfolio";
import { useReducedMotionPref } from "@/hooks/useReducedMotion";
import Magnetic from "./Magnetic";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function AavoraGlobal() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = useReducedMotionPref();
  const activeCategory = aavoraData.categories[activeIndex];

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      gsap.from(".aavora-reveal", {
        y: 34,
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
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      id="aavora-global"
      ref={sectionRef}
      className="relative z-20 w-full bg-stone text-stone-ink py-24 md:py-36 overflow-x-clip"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        {/* Header */}
        <div className="mb-14 md:mb-20 flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-b border-stone-ink/15 pb-10">
          <div className="aavora-reveal flex flex-col gap-4 max-w-3xl">
            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em]">
              <span className="text-bronze">03 / Featured Venture</span>
              <span className="text-stone-ink/25">—</span>
              <span className="text-stone-muted">{aavoraData.role}</span>
            </div>
            <h2 className="font-display text-[clamp(3rem,8vw,7rem)] font-semibold uppercase leading-[0.88] tracking-[-0.04em] text-stone-ink">
              Aavora{" "}
              <span className="font-serif italic font-normal lowercase tracking-[-0.01em] text-bronze">
                global
              </span>
            </h2>
            <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-stone-muted">
              <Globe2 className="h-3.5 w-3.5 text-bronze" />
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
                className="group inline-flex items-center gap-3 bg-stone-ink px-6 py-4 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-stone transition-colors duration-300 hover:bg-bronze"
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

        {/* Interactive Material & Category Showcase */}
        <div className="aavora-reveal mb-16 md:mb-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Large Editorial Image */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#ddd6c9]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCategory.id}
                  initial={reducedMotion ? false : { opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reducedMotion ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={activeCategory.image}
                    alt={activeCategory.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-ink/55 via-transparent to-transparent" />
                </motion.div>
              </AnimatePresence>

              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-stone">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-stone/80">
                    Category 0{activeIndex + 1} / 04
                  </span>
                  <h3 className="font-serif italic text-2xl md:text-3xl">
                    {activeCategory.subtitle}
                  </h3>
                </div>
              </div>
            </div>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-stone-muted">
              Editorial material direction photography · representative category imagery
            </p>
          </div>

          {/* Category Accordion / Selector */}
          <div className="lg:col-span-5 flex flex-col">
            <p className="mb-8 text-lg md:text-xl font-light leading-relaxed text-stone-ink/85">
              {aavoraData.intro}
            </p>

            <div className="border-t border-stone-ink/15">
              {aavoraData.categories.map((cat, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className="group w-full border-b border-stone-ink/15 py-5 text-left transition-colors"
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <div className="flex items-baseline gap-4">
                        <span
                          className={`font-mono text-[10px] tracking-[0.2em] ${
                            isSelected ? "text-bronze" : "text-stone-muted"
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <span
                          className={`font-display text-2xl md:text-3xl font-medium tracking-[-0.025em] transition-colors ${
                            isSelected
                              ? "text-stone-ink"
                              : "text-stone-ink/50 group-hover:text-stone-ink"
                          }`}
                        >
                          {cat.title}
                        </span>
                      </div>
                      <span
                        className={`h-2 w-2 rounded-full transition-colors ${
                          isSelected ? "bg-bronze" : "bg-transparent border border-stone-ink/25"
                        }`}
                      />
                    </div>
                    {isSelected && (
                      <motion.p
                        initial={reducedMotion ? false : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        transition={{ duration: 0.3 }}
                        className="mt-3 pl-8 text-sm md:text-base font-light leading-relaxed text-stone-ink/75"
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
        <div className="aavora-reveal grid grid-cols-1 md:grid-cols-3 gap-10 border-t border-stone-ink/15 pt-12">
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
    </section>
  );
}
