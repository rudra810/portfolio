"use client";

import { useRef, useState } from "react";
import Image from "next/image";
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
  Maximize2,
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
import Lightbox from "./Lightbox";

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
  const [activeShot, setActiveShot] = useState<number>(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const reducedMotion = useReducedMotionPref();

  const activeCap =
    vahanData.capabilities.find((c) => c.id === activeCapId) ?? vahanData.capabilities[0];
  const ActiveIcon = capabilityIcons[activeCap.id] ?? Layers;
  const currentShot = vahanData.screenshots[activeShot] ?? vahanData.screenshots[0];

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      gsap.from(".vahan-reveal", {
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
      id="the-vahan"
      ref={sectionRef}
      className="relative z-10 w-full border-t border-ivory/10 bg-charcoal-soft py-20 sm:py-24 md:py-32 lg:py-36 overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-12%] top-[10%] h-[420px] w-[420px] md:h-[560px] md:w-[560px] rounded-full ambient-sage opacity-50"
      />

      <div className="relative mx-auto max-w-[1440px] 2xl:max-w-[1600px] px-4 sm:px-6 md:px-10 lg:px-14">
        {/* Header */}
        <div className="mb-12 md:mb-16 flex flex-col lg:flex-row lg:items-end justify-between gap-6 md:gap-8 border-b border-ivory/12 pb-8 md:pb-10">
          <div className="vahan-reveal flex flex-col gap-3 md:gap-4 max-w-3xl">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em]">
              <span className="text-sage">02 / Flagship Project</span>
              <span className="text-ivory/25">—</span>
              <span className="text-ivory-muted">{vahanData.role}</span>
            </div>
            <h2 className="font-display text-[clamp(2.5rem,8.5vw,7.5rem)] font-semibold uppercase leading-[0.87] tracking-[-0.045em] text-ivory">
              {vahanData.name}
            </h2>
            <p className="font-serif italic text-xl sm:text-2xl md:text-3xl text-sage/95">
              {vahanData.tagline}
            </p>
          </div>

          <div className="vahan-reveal flex flex-col items-start lg:items-end gap-3">
            <Magnetic>
              <a
                href={vahanData.url}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="explore"
                className="group inline-flex min-h-[48px] items-center gap-3 bg-ivory px-6 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-charcoal transition-colors duration-300 hover:bg-sage"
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

        {/* Authentic Live Screenshot Gallery */}
        <div className="vahan-reveal mb-16 md:mb-20 flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-sage">
              Authentic Live Screenshots
            </span>
            <div className="flex flex-wrap gap-2">
              {vahanData.screenshots.map((shot, idx) => (
                <button
                  key={shot.src}
                  type="button"
                  onClick={() => setActiveShot(idx)}
                  className={`min-h-[38px] border px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${
                    activeShot === idx
                      ? "border-sage bg-sage-deep text-sage"
                      : "border-ivory/15 text-ivory-muted hover:border-ivory/35 hover:text-ivory"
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
            className="group relative aspect-[16/10] w-full overflow-hidden border border-ivory/15 bg-charcoal text-left transition-colors duration-300 hover:border-sage/60"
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
                  sizes="(max-width: 768px) 100vw, (max-width: 1440px) 92vw, 1480px"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
              </motion.div>
            </AnimatePresence>

            <span className="absolute right-3 top-3 sm:right-5 sm:top-5 inline-flex items-center gap-1.5 border border-ivory/25 bg-charcoal/80 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ivory backdrop-blur-sm transition-colors group-hover:border-sage group-hover:text-sage">
              <Maximize2 className="h-3 w-3" />
              <span className="hidden sm:inline">View Full</span>
            </span>
          </button>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-ivory-muted">
            <p className="max-w-3xl leading-relaxed">{vahanData.screenshotNote}</p>
            <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.16em] text-sage">
              {currentShot.label} · 1440×900
            </span>
          </div>
        </div>

        {/* Intro + Role Overview */}
        <div className="mb-16 md:mb-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="vahan-reveal lg:col-span-7">
            <p className="text-lg sm:text-xl md:text-3xl font-light leading-[1.35] text-ivory/90">
              {vahanData.intro}
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              {vahanData.stack.map((tech) => (
                <span
                  key={tech}
                  className="border border-ivory/15 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ivory/80"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="vahan-reveal lg:col-span-5 flex flex-col gap-4 border-t lg:border-t-0 lg:border-l border-ivory/12 pt-8 lg:pt-0 lg:pl-8">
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
        <div className="vahan-reveal mb-16 md:mb-24 border border-ivory/12 bg-charcoal">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ivory/12 px-4 py-4 sm:px-6 md:px-8">
            <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-ivory-muted">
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
                    className={`group flex min-h-[48px] shrink-0 lg:shrink items-center justify-between gap-4 border-r lg:border-r-0 lg:border-b border-ivory/10 px-4 sm:px-5 py-3.5 text-left transition-colors duration-200 ${
                      isSelected
                        ? "bg-sage-deep text-ivory"
                        : "text-ivory-muted hover:bg-ivory/[0.03] hover:text-ivory"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`font-mono text-[10px] tracking-[0.18em] ${
                          isSelected ? "text-sage" : "text-ivory-muted/60"
                        }`}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-sm sm:text-base md:text-lg font-medium whitespace-nowrap">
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
            <div className="lg:col-span-7 flex flex-col justify-between p-5 sm:p-7 md:p-10 lg:p-12 min-h-[320px] md:min-h-[380px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCap.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col gap-5 md:gap-6"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-sage">
                      {activeCap.category}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center border border-sage/35 bg-sage-deep text-sage">
                      <ActiveIcon className="h-5 w-5" />
                    </div>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl md:text-5xl font-semibold tracking-[-0.03em] text-ivory">
                    {activeCap.label}
                  </h3>

                  <p className="text-sm sm:text-base md:text-lg font-light leading-relaxed text-ivory/85 max-w-xl">
                    {activeCap.summary}
                  </p>

                  <div className="mt-2 border-t border-ivory/10 pt-5 flex flex-col gap-3">
                    {activeCap.details.map((line) => (
                      <div key={line} className="flex items-start gap-3 text-sm text-ivory/80">
                        <span className="mt-2 h-px w-4 shrink-0 bg-sage" />
                        <span>{line}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="mt-8 pt-5 border-t border-ivory/10 flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-ivory-muted">
                <span>Product Capability Overview</span>
                <a
                  href={vahanData.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sage hover:text-sage-bright transition-colors"
                >
                  Open live platform <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Architecture Flow Diagram */}
        <div className="vahan-reveal mb-16 md:mb-20">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-sage">
              System Architecture &amp; Workflow
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ivory-muted">
              Multi-Tenant SaaS Flow
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-ivory/12 bg-charcoal divide-y sm:divide-y-0 sm:grid-rows-2 lg:grid-rows-1">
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
            ].map((node, idx) => {
              const Icon = node.icon;
              return (
                <div
                  key={node.step}
                  className={`p-5 sm:p-6 md:p-8 flex flex-col gap-4 justify-between border-ivory/12 ${
                    idx % 2 === 1 ? "sm:border-l" : ""
                  } ${idx >= 2 ? "sm:border-t lg:border-t-0" : ""} ${
                    idx > 0 ? "lg:border-l" : ""
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] tracking-[0.2em] text-sage">
                      LAYER {node.step}
                    </span>
                    <Icon className="h-4 w-4 text-ivory-muted" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <h4 className="font-display text-lg md:text-xl font-medium text-ivory">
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
        <div className="vahan-reveal grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-ivory/12 pt-10 md:pt-12">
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

      <Lightbox
        images={vahanData.screenshots}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={(idx) => setLightboxIdx(idx)}
        liveUrl={vahanData.url}
      />
    </section>
  );
}
