"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight, Download, ExternalLink } from "lucide-react";
import { heroData, siteConfig } from "@/data/portfolio";
import { useReducedMotionPref } from "@/hooks/useReducedMotion";
import PortraitFrame from "./PortraitFrame";
import Magnetic from "./Magnetic";
import { useLenis } from "lenis/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitParallaxRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const reducedMotion = useReducedMotionPref();
  const lenis = useLenis();

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });

        if (headlineRef.current) {
          tl.to(headlineRef.current, { y: -42, opacity: 0.88, ease: "none" }, 0);
        }

        if (portraitParallaxRef.current) {
          tl.to(portraitParallaxRef.current, { y: -56, ease: "none" }, 0);
        }
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, selector: string) => {
    e.preventDefault();
    const el = document.querySelector(selector) as HTMLElement | null;
    if (!el) return;
    if (lenis) {
      lenis.scrollTo(el, { offset: -20 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-[100svh] w-full flex flex-col justify-between pt-24 pb-8 sm:pt-28 md:pb-10 overflow-x-clip"
    >
      {/* Subtle atmospheric lighting backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[-18%] left-[12%] h-[420px] w-[420px] md:h-[680px] md:w-[680px] rounded-full ambient-sage opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 md:h-48 bg-gradient-to-t from-charcoal via-charcoal/60 to-transparent"
      />

      {/* Main Content Grid */}
      <div className="relative z-10 mx-auto my-auto grid w-full max-w-[1440px] 2xl:max-w-[1600px] grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 px-4 sm:px-6 md:px-10 lg:px-14 items-center">
        {/* Left Editorial Typography */}
        <div className="lg:col-span-8 flex flex-col gap-5 sm:gap-6 md:gap-8">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-ivory-muted"
          >
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-sage" />
            <span>{siteConfig.name}</span>
            <span className="hidden sm:inline text-ivory/25">/</span>
            <span className="text-sage">Product · Ventures</span>
          </motion.div>

          <h1
            ref={headlineRef}
            className="font-display font-semibold uppercase tracking-[-0.045em] leading-[0.89] text-[clamp(2.35rem,8.4vw,7.9rem)] text-ivory"
          >
            {heroData.headlineLines.map((line, lineIdx) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={reducedMotion ? false : { y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: 0.9,
                    delay: 0.2 + lineIdx * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {lineIdx === 1 ? (
                    <>
                      INTO{" "}
                      <span className="font-serif italic font-normal lowercase tracking-[-0.015em] text-sage text-[1.06em]">
                        products.
                      </span>
                    </>
                  ) : (
                    line
                  )}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl text-sm sm:text-base md:text-xl font-light leading-relaxed text-ivory/85"
          >
            {heroData.supportingText}
          </motion.p>

          {/* Identity role strip */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="flex flex-wrap items-center gap-x-2.5 sm:gap-x-3 gap-y-1.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-ivory-muted"
          >
            {heroData.roles.map((role, i) => (
              <span key={role} className="inline-flex items-center gap-2.5 sm:gap-3">
                <span>{role}</span>
                {i < heroData.roles.length - 1 && (
                  <span className="h-1 w-1 rounded-full bg-sage/60" aria-hidden="true" />
                )}
              </span>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.68, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2"
          >
            <Magnetic>
              <a
                href="#the-vahan"
                onClick={(e) => handleScrollTo(e, "#the-vahan")}
                className="group inline-flex min-h-[46px] items-center gap-2.5 bg-ivory px-5 sm:px-6 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-charcoal transition-colors duration-300 hover:bg-sage"
              >
                Explore Work
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Magnetic>

            <Magnetic>
              <Link
                href={siteConfig.resumePath}
                className="group inline-flex min-h-[46px] items-center gap-2 border border-ivory/25 px-5 sm:px-6 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-ivory transition-colors duration-300 hover:border-sage hover:text-sage"
              >
                <Download className="h-3.5 w-3.5" />
                Resume
              </Link>
            </Magnetic>

            <div className="flex items-center gap-4 pt-1 sm:pt-0 sm:pl-2">
              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center gap-1 font-mono text-[10px] uppercase tracking-[0.18em] text-ivory-muted hover:text-sage transition-colors"
                aria-label="LinkedIn profile (opens in new tab)"
              >
                LinkedIn
                <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center gap-1 font-mono text-[10px] uppercase tracking-[0.18em] text-ivory-muted hover:text-sage transition-colors"
                aria-label="GitHub profile (opens in new tab)"
              >
                GitHub
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Portrait Composition — crisp proportion matching photo.png (240x322) */}
        <div className="lg:col-span-4 flex justify-start sm:justify-center lg:justify-end">
          <div
            ref={portraitParallaxRef}
            className="w-full max-w-[240px] sm:max-w-[270px] lg:max-w-[295px]"
          >
            <motion.div
              initial={reducedMotion ? false : { clipPath: "inset(100% 0% 0% 0%)", opacity: 0.4 }}
              animate={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
              transition={{ duration: 1.0, delay: 0.35, ease: [0.76, 0, 0.24, 1] }}
            >
              <PortraitFrame
                priority
                label="RUDRAPRATAP"
                sublabel="DEHRADUN, IN"
              />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Cue */}
      <div className="relative z-10 mx-auto mt-10 flex w-full max-w-[1440px] 2xl:max-w-[1600px] items-center justify-between gap-4 border-t border-ivory/10 pt-5 px-4 sm:px-6 md:px-10 lg:px-14">
        <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-ivory-muted">
          {siteConfig.coordinates}
        </span>

        <a
          href="#about"
          onClick={(e) => handleScrollTo(e, "#about")}
          className="group inline-flex min-h-[40px] items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-ivory-muted hover:text-sage transition-colors"
        >
          <span className="hidden sm:inline">Scroll to explore</span>
          <span className="sm:hidden">Scroll</span>
          <span className="relative flex h-8 w-8 items-center justify-center rounded-full border border-ivory/20 overflow-hidden group-hover:border-sage transition-colors">
            <motion.span
              animate={reducedMotion ? undefined : { y: [0, 3, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <ArrowDown className="h-3.5 w-3.5" />
            </motion.span>
          </span>
        </a>
      </div>
    </section>
  );
}
