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

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
      });

      if (headlineRef.current) {
        tl.to(headlineRef.current, { y: -48, opacity: 0.85, ease: "none" }, 0);
      }

      if (portraitParallaxRef.current) {
        tl.to(portraitParallaxRef.current, { y: -72, scale: 1.03, ease: "none" }, 0);
      }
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
      className="relative min-h-[100svh] w-full flex flex-col justify-between pt-24 pb-8 md:pt-28 md:pb-10 overflow-x-clip"
    >
      {/* Subtle atmospheric lighting backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[-18%] left-[18%] h-[680px] w-[680px] rounded-full ambient-sage opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-charcoal via-charcoal/60 to-transparent"
      />

      {/* Main Content Grid */}
      <div className="relative z-10 mx-auto my-auto grid w-full max-w-[1440px] grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 px-5 md:px-10 lg:px-14 items-center">
        {/* Left Editorial Typography */}
        <div className="lg:col-span-8 flex flex-col gap-6 md:gap-8">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[10px] md:text-[11px] uppercase tracking-[0.22em] text-ivory-muted"
          >
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-sage" />
            <span>{siteConfig.name}</span>
            <span className="text-ivory/25">/</span>
            <span className="text-sage">Product · Ventures</span>
          </motion.div>

          <h1
            ref={headlineRef}
            className="font-display font-semibold uppercase tracking-[-0.045em] leading-[0.88] text-[clamp(3rem,8.4vw,7.9rem)] text-ivory"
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
            className="max-w-xl text-base md:text-xl font-light leading-relaxed text-ivory/85"
          >
            {heroData.supportingText}
          </motion.p>

          {/* Identity role strip */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[10px] md:text-[11px] uppercase tracking-[0.18em] text-ivory-muted"
          >
            {heroData.roles.map((role, i) => (
              <span key={role} className="inline-flex items-center gap-3">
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
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <Magnetic>
              <a
                href="#the-vahan"
                onClick={(e) => handleScrollTo(e, "#the-vahan")}
                className="group inline-flex items-center gap-3 bg-ivory px-6 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-charcoal transition-colors duration-300 hover:bg-sage"
              >
                Explore Work
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Magnetic>

            <Magnetic>
              <Link
                href={siteConfig.resumePath}
                className="group inline-flex items-center gap-2.5 border border-ivory/25 px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.2em] text-ivory transition-colors duration-300 hover:border-sage hover:text-sage"
              >
                <Download className="h-3.5 w-3.5" />
                Download Resume
              </Link>
            </Magnetic>

            <div className="flex items-center gap-4 pl-1 md:pl-3">
              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.18em] text-ivory-muted hover:text-sage transition-colors"
                aria-label="LinkedIn profile (opens in new tab)"
              >
                LinkedIn
                <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.18em] text-ivory-muted hover:text-sage transition-colors"
                aria-label="GitHub profile (opens in new tab)"
              >
                GitHub
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Portrait Composition */}
        <div className="lg:col-span-4 flex justify-start lg:justify-end">
          <div ref={portraitParallaxRef} className="w-full max-w-[360px] lg:max-w-[380px]">
            <motion.div
              initial={reducedMotion ? false : { clipPath: "inset(100% 0% 0% 0%)", opacity: 0.4 }}
              animate={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
              transition={{ duration: 1.05, delay: 0.35, ease: [0.76, 0, 0.24, 1] }}
              className="relative"
            >
              <PortraitFrame
                priority
                className="aspect-[3/4] w-full"
                label="RUDRAPRATAP"
                sublabel="FOUNDER"
              />
              <div className="mt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-ivory-muted">
                <span>Builder · Co-founder</span>
                <span className="text-sage">Dehradun, IN</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Cue */}
      <div className="relative z-10 mx-auto mt-10 flex w-full max-w-[1440px] items-end justify-between border-t border-ivory/10 pt-5 px-5 md:px-10 lg:px-14">
        <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-ivory-muted">
          <span>{siteConfig.coordinates}</span>
        </div>

        <a
          href="#about"
          onClick={(e) => handleScrollTo(e, "#about")}
          className="group inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-ivory-muted hover:text-sage transition-colors"
        >
          <span>Scroll to explore</span>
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
