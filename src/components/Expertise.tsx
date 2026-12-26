"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { allSkills, skillGroups } from "@/data/portfolio";
import { useReducedMotionPref } from "@/hooks/useReducedMotion";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function Expertise() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeGroup, setActiveGroup] = useState<string>("all");
  const reducedMotion = useReducedMotionPref();

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      gsap.from(".skill-reveal", {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.05,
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

  const visibleSkills =
    activeGroup === "all"
      ? allSkills
      : skillGroups.find((g) => g.id === activeGroup)?.skills ?? [];

  return (
    <section
      id="expertise"
      ref={sectionRef}
      className="relative z-20 w-full border-t border-ivory/10 bg-charcoal-soft py-24 md:py-36 overflow-x-clip"
    >
      <div className="mx-auto max-w-[1440px] 2xl:max-w-[1600px] px-4 sm:px-6 md:px-10 lg:px-14">
        <div className="mb-14 md:mb-16 flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-b border-ivory/12 pb-8">
          <div className="skill-reveal flex flex-col gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-sage">
              05 / Technical Expertise
            </span>
            <h2 className="font-display text-[clamp(2.4rem,6vw,5rem)] font-semibold uppercase leading-[0.9] tracking-[-0.04em] text-ivory">
              Stack{" "}
              <span className="font-serif italic font-normal lowercase text-sage">
                &amp;
              </span>{" "}
              capabilities.
            </h2>
          </div>

          {/* Domain Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter technologies by domain"
            className="skill-reveal flex flex-wrap gap-2"
          >
            {[
              { id: "all", label: "All (14)" },
              ...skillGroups.map((g) => ({ id: g.id, label: g.name })),
            ].map((tab) => {
              const isActive = activeGroup === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveGroup(tab.id)}
                  className={`border px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors duration-200 ${
                    isActive
                      ? "border-sage bg-sage-deep text-sage"
                      : "border-ivory/15 text-ivory-muted hover:border-ivory/35 hover:text-ivory"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Skill Grid — no fake percentages or progress bars */}
        <div className="skill-reveal mb-16 flex flex-wrap gap-3 md:gap-4">
          {allSkills.map((skill) => {
            const isHighlighted = (visibleSkills as readonly string[]).includes(skill);
            return (
              <motion.span
                key={skill}
                layout={!reducedMotion}
                animate={{
                  opacity: isHighlighted ? 1 : 0.22,
                  scale: isHighlighted ? 1 : 0.96,
                }}
                transition={{ duration: 0.25 }}
                className={`inline-flex items-center gap-3 border px-5 py-3.5 md:px-7 md:py-4 font-display text-xl md:text-3xl font-medium tracking-[-0.025em] transition-colors duration-300 ${
                  isHighlighted
                    ? "border-ivory/18 bg-charcoal text-ivory hover:border-sage hover:text-sage"
                    : "border-ivory/8 bg-transparent text-ivory-muted"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isHighlighted ? "bg-sage" : "bg-ivory/20"
                  }`}
                />
                {skill}
              </motion.span>
            );
          })}
        </div>

        {/* Domain Summary Rows */}
        <div className="skill-reveal grid grid-cols-1 md:grid-cols-3 border-t border-ivory/12 divide-y md:divide-y-0 md:divide-x divide-ivory/12">
          {skillGroups.map((group, idx) => (
            <button
              key={group.id}
              type="button"
              onClick={() =>
                setActiveGroup((prev) => (prev === group.id ? "all" : group.id))
              }
              className={`group p-6 md:p-8 text-left flex flex-col gap-3 transition-colors duration-200 ${
                activeGroup === group.id ? "bg-sage-deep/60" : "hover:bg-ivory/[0.02]"
              }`}
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-sage">
                0{idx + 1} / {group.name}
              </span>
              <p className="text-sm md:text-base font-light text-ivory/80 leading-relaxed">
                {group.note}
              </p>
              <span className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ivory-muted">
                {group.skills.join(" · ")}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
