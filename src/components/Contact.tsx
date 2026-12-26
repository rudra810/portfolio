"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Check, Copy, Download, ExternalLink, Mail, Phone } from "lucide-react";
import { siteConfig } from "@/data/portfolio";
import { useReducedMotionPref } from "@/hooks/useReducedMotion";
import Magnetic from "./Magnetic";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  const reducedMotion = useReducedMotionPref();

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      gsap.from(".contact-reveal", {
        y: 36,
        opacity: 0,
        duration: 0.85,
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

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: open mail client if clipboard is blocked
      window.location.href = `mailto:${siteConfig.email}`;
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative z-20 w-full border-t border-ivory/10 bg-charcoal-soft py-24 md:py-36 overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 bottom-[-20%] h-[560px] w-[560px] -translate-x-1/2 rounded-full ambient-sage opacity-55"
      />

      <div className="relative mx-auto max-w-[1440px] 2xl:max-w-[1600px] px-4 sm:px-6 md:px-10 lg:px-14">
        <div className="mb-12 md:mb-20 flex flex-col lg:flex-row lg:items-end justify-between gap-8 md:gap-10">
          <div className="contact-reveal flex flex-col gap-4 max-w-4xl">
            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-sage">
              07 / Contact
            </span>
            <h2 className="font-display text-[clamp(2.25rem,8.5vw,7.4rem)] font-semibold uppercase leading-[0.89] tracking-[-0.045em] text-ivory">
              Have an idea?
              <br />
              <span className="font-serif italic font-normal lowercase text-sage tracking-[-0.015em]">
                let&apos;s build it.
              </span>
            </h2>
          </div>

          <div className="contact-reveal shrink-0">
            <Magnetic strength={0.35}>
              <a
                href={`mailto:${siteConfig.email}`}
                data-cursor="explore"
                className="group flex h-36 w-36 md:h-44 md:w-44 flex-col items-center justify-center rounded-full bg-ivory text-charcoal transition-colors duration-300 hover:bg-sage"
              >
                <ArrowUpRight className="mb-2 h-6 w-6 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em]">
                  Start a Talk
                </span>
              </a>
            </Magnetic>
          </div>
        </div>

        {/* Direct Details + External Links */}
        <div className="contact-reveal grid grid-cols-1 md:grid-cols-12 gap-10 border-t border-ivory/12 pt-12">
          {/* Email */}
          <div className="md:col-span-5 flex flex-col gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ivory-muted">
              Email
            </span>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center gap-2 font-display text-xl sm:text-2xl md:text-3xl font-medium text-ivory hover:text-sage transition-colors break-all"
              >
                <Mail className="h-5 w-5 shrink-0 text-sage" />
                {siteConfig.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1.5 border border-ivory/20 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-ivory-muted hover:border-sage hover:text-sage transition-colors"
              >
                {copied ? <Check className="h-3 w-3 text-sage" /> : <Copy className="h-3 w-3" />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
          </div>

          {/* Phone */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ivory-muted">
              Phone
            </span>
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center gap-2 font-display text-xl md:text-2xl font-medium text-ivory hover:text-sage transition-colors"
            >
              <Phone className="h-4 w-4 text-sage" />
              {siteConfig.phone}
            </a>
          </div>

          {/* Links & Resume */}
          <div className="md:col-span-4 flex flex-col gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ivory-muted">
              Profiles &amp; Ventures
            </span>
            <div className="grid grid-cols-2 gap-x-6 gap-y-3 font-mono text-[11px] uppercase tracking-[0.18em]">
              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-ivory hover:text-sage transition-colors"
              >
                LinkedIn <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-ivory hover:text-sage transition-colors"
              >
                GitHub <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href={siteConfig.links.theVahan}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-ivory hover:text-sage transition-colors"
              >
                The Vahan <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href={siteConfig.links.aavoraGlobal}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-ivory hover:text-sage transition-colors"
              >
                Aavora Global <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <Link
              href={siteConfig.resumePath}
              className="mt-3 inline-flex w-fit items-center gap-2 border border-ivory/20 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ivory hover:border-sage hover:text-sage transition-colors"
            >
              <Download className="h-3.5 w-3.5" />
              Download Resume
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
