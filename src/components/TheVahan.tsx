"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  Cpu,
  Database,
  ExternalLink,
  Layers,
  MapPin,
  Smartphone,
  ShieldCheck,
  Sparkles,
  Truck,
  Wallet,
  Building2,
} from "lucide-react";
import { vahanData } from "@/data/portfolio";
import { useReducedMotionPref } from "@/hooks/useReducedMotion";
import Magnetic from "./Magnetic";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const capabilityIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  dashboard: Layers,
  assets: Truck,
  telematics: MapPin,
  "driver-app": Smartphone,
  "owner-app": Smartphone,
  onboarding: ShieldCheck,
  dispatch: Cpu,
  expenses: Wallet,
  admin: Building2,
  "ai-ops": Sparkles,
};

export default function TheVahan() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCapId, setActiveCapId] = useState<string>(vahanData.capabilities[0].id);
  const reducedMotion = useReducedMotionPref();

  const activeCap =
    vahanData.capabilities.find((c) => c.id === activeCapId) ?? vahanData.capabilities[0];
  const ActiveIcon = capabilityIcons[activeCap.id] ?? Layers;

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      gsap.from(".vahan-reveal", {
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
      id="the-vahan"
      ref={sectionRef}
      className="relative z-10 w-full border-t border-ivory/10 bg-charcoal-soft py-24 md:py-36 overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-12%] top-[10%] h-[560px] w-[560px] rounded-full ambient-sage opacity-50"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        {/* Header */}
        <div className="mb-14 md:mb-20 flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-b border-ivory/12 pb-10">
          <div className="vahan-reveal flex flex-col gap-4 max-w-3xl">
            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em]">
              <span className="text-sage">02 / Flagship Project</span>
              <span className="text-ivory/25">—</span>
              <span className="text-ivory-muted">{vahanData.role}</span>
            </div>
            <h2 className="font-display text-[clamp(3.2rem,8.5vw,7.5rem)] font-semibold uppercase leading-[0.86] tracking-[-0.045em] text-ivory">
              {vahanData.name}
            </h2>
            <p className="font-serif italic text-2xl md:text-3xl text-sage/95">
              {vahanData.tagline}
            </p>
          </div>

          <div className="vahan-reveal flex flex-col items-start lg:items-end gap-4">
            <Magnetic>
              <a
                href={vahanData.url}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="explore"
                className="group inline-flex items-center gap-3 bg-ivory px-6 py-4 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-charcoal transition-colors duration-300 hover:bg-sage"
              >
                Visit The Vahan
                <ExternalLink className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Magnetic>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ivory-muted">
              fleetgaurd-delta.vercel.app
            </span>
          </div>
        </div>

        {/* Intro + Role Overview */}
        <div className="mb-16 md:mb-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="vahan-reveal lg:col-span-7">
            <p className="text-xl md:text-3xl font-light leading-[1.35] text-ivory/90">
              {vahanData.intro}
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {vahanData.stack.map((tech) => (
                <span
                  key={tech}
                  className="border border-ivory/15 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ivory/80"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="vahan-reveal lg:col-span-5 flex flex-col gap-4 border-l border-ivory/12 pl-0 lg:pl-8">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-sage">
              My Role &amp; Responsibilities
            </span>
            <ul className="flex flex-col gap-3">
              {vahanData.responsibilities.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm md:text-base font-light leading-relaxed text-ivory/80"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Interactive Product Capabilities Explorer */}
        <div className="vahan-reveal mb-20 md:mb-28 border border-ivory/12 bg-charcoal">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ivory/12 px-5 py-4 md:px-8">
            <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-ivory-muted">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-sage" />
              <span>Platform Capabilities Explorer</span>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-sage">
              10 Core Modules
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Module Selector Tabs */}
            <div
              role="tablist"
              aria-label="The Vahan platform capabilities"
              className="lg:col-span-5 flex lg:flex-col overflow-x-auto no-scrollbar border-b lg:border-b-0 lg:border-r border-ivory/12"
            >
              {vahanData.capabilities.map((cap, idx) => {
                const isSelected = cap.id === activeCap.id;
                return (
                  <button
                    key={cap.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveCapId(cap.id)}
                    className={`group flex shrink-0 lg:shrink items-center justify-between gap-4 border-r lg:border-r-0 lg:border-b border-ivory/10 px-5 py-4 text-left transition-colors duration-200 ${
                      isSelected
                        ? "bg-sage-deep text-ivory"
                        : "text-ivory-muted hover:bg-ivory/[0.03] hover:text-ivory"
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`font-mono text-[10px] tracking-[0.18em] ${
                          isSelected ? "text-sage" : "text-ivory-muted/60"
                        }`}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-base md:text-lg font-medium whitespace-nowrap">
                        {cap.label}
                      </span>
                    </div>
                    <ArrowUpRight
                      className={`hidden lg:block h-4 w-4 transition-all duration-200 ${
                        isSelected
                          ? "text-sage opacity-100 translate-x-0"
                          : "opacity-0 -translate-x-1 group-hover:opacity-60 group-hover:translate-x-0"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Detail Panel */}
            <div className="lg:col-span-7 flex flex-col justify-between p-6 md:p-10 lg:p-12 min-h-[380px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCap.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col gap-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-sage">
                      {activeCap.category}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center border border-sage/35 bg-sage-deep text-sage">
                      <ActiveIcon className="h-5 w-5" />
                    </div>
                  </div>

                  <h3 className="font-display text-3xl md:text-5xl font-semibold tracking-[-0.03em] text-ivory">
                    {activeCap.label}
                  </h3>

                  <p className="text-base md:text-lg font-light leading-relaxed text-ivory/85 max-w-xl">
                    {activeCap.summary}
                  </p>

                  <div className="mt-2 border-t border-ivory/10 pt-6 flex flex-col gap-3">
                    {activeCap.details.map((line) => (
                      <div key={line} className="flex items-start gap-3 text-sm text-ivory/80">
                        <span className="mt-2 h-px w-4 shrink-0 bg-sage" />
                        <span>{line}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="mt-10 pt-5 border-t border-ivory/10 flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-ivory-muted">
                <span>Architecture View · Conceptual Module Breakdown</span>
                <a
                  href={vahanData.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sage hover:text-sage-bright transition-colors"
                >
                  Inspect live platform <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Architecture Flow Diagram */}
        <div className="vahan-reveal mb-20 md:mb-24">
          <div className="mb-6 flex items-baseline justify-between gap-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-sage">
              System Architecture &amp; Workflow
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ivory-muted">
              Multi-Tenant SaaS Flow
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 border border-ivory/12 bg-charcoal divide-y md:divide-y-0 md:divide-x divide-ivory/12">
            {[
              {
                step: "01",
                title: "Edge & Field Apps",
                desc: "GPS telematics devices, Flutter Driver App, and Flutter Owner App stream field updates and verification records.",
                icon: Smartphone,
              },
              {
                step: "02",
                title: "API & Telematics Layer",
                desc: "FastAPI REST services validate tenant context, coordinate dispatch workflows, and normalize device telemetry.",
                icon: Cpu,
              },
              {
                step: "03",
                title: "Multi-Tenant Core",
                desc: "PostgreSQL relational storage separating fleet operators, vehicles, hardware assets, trips, and expenses.",
                icon: Database,
              },
              {
                step: "04",
                title: "Cockpit & AI Ops",
                desc: "React / Next.js dashboard and AI-assisted operational workflows turning fleet data into structured decisions.",
                icon: Sparkles,
              },
            ].map((node) => {
              const Icon = node.icon;
              return (
                <div key={node.step} className="p-6 md:p-8 flex flex-col gap-4 justify-between">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] tracking-[0.2em] text-sage">
                      LAYER {node.step}
                    </span>
                    <Icon className="h-4 w-4 text-ivory-muted" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <h4 className="font-display text-xl font-medium text-ivory">
                      {node.title}
                    </h4>
                    <p className="text-sm font-light leading-relaxed text-ivory/75">
                      {node.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Engineering Challenges & Solutions */}
        <div className="vahan-reveal grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-ivory/12 pt-12">
          {vahanData.challenges.map((item, idx) => (
            <div key={item.title} className="flex flex-col gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-sage">
                Challenge 0{idx + 1}
              </span>
              <h3 className="font-display text-xl md:text-2xl font-medium text-ivory">
                {item.title}
              </h3>
              <p className="text-sm md:text-base font-light leading-relaxed text-ivory/78">
                {item.solution}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
