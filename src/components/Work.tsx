"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioData } from "@/data/portfolio";
import ProjectShowcase from "./ProjectShowcase";

export default function Work() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!containerRef.current || !trackRef.current) return;
    
    // Animate the huge WORK text horizontally, but rely on CSS sticky for the viewport 
    // instead of GSAP pinning to prevent .pin-spacer layout calculation bugs for child components.
    gsap.to(trackRef.current, {
      xPercent: -50,
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
      }
    });

  }, { scope: containerRef });

  return (
    <section id="work" className="relative w-full z-40 bg-brand-cream text-brand-black rounded-t-[3rem] -mt-10">
      
      {/* WORK INTRO CHAPTER */}
      <div ref={containerRef} className="relative w-full h-[150vh]">
        
        {/* WORK VIEWPORT (Sticky) */}
        <div className="sticky top-0 w-full h-screen overflow-hidden flex flex-col justify-center">
          
          <div className="absolute top-12 left-4 md:left-12 flex items-center gap-4 text-brand-muted font-mono text-[11px] uppercase tracking-widest z-10">
            <span>Selected Projects</span>
            <div className="w-8 h-px bg-brand-muted/30"></div>
            <span>2024 — 2026</span>
          </div>

          {/* WORK TRACK */}
          <div 
            ref={trackRef} 
            className="whitespace-nowrap flex items-center w-[200vw]"
          >
            <h2 className="font-display text-[clamp(150px,28vw,400px)] leading-[0.75] tracking-[-0.04em] uppercase pointer-events-none pl-4 md:pl-12">
              WORK WORK WORK WORK WORK WORK
            </h2>
          </div>
        </div>
      </div>

      {/* PROJECT 01 to 04 loop in normal document flow */}
      <div className="flex flex-col px-4 md:px-12 w-full relative z-40">
        <div className="max-w-[1500px] mx-auto w-full">
          {portfolioData.projects.map((project, index) => (
            <ProjectShowcase 
              key={project.id} 
              project={project} 
              index={index} 
            />
          ))}
        </div>
      </div>
    </section>
  );
}
