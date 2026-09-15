"use client";

import { useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { 
  VahanPlaceholder, 
  TypographyPlaceholder, 
  MisstakePlaceholder, 
  MontyPlaceholder 
} from "./WorkMockups";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function ProjectShowcase({ project, index }: { project: any, index: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const visualWrapperRef = useRef<HTMLDivElement>(null);
  const visualInnerRef = useRef<HTMLDivElement>(null);
  
  const headerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const techRef = useRef<HTMLDivElement>(null);
  const ctaDesktopRef = useRef<HTMLDivElement>(null);
  const ctaMobileRef = useRef<HTMLDivElement>(null);

  const [isHovered, setIsHovered] = useState(false);

  useGSAP(() => {
    if (!containerRef.current) return;

    // 1. Entrance animation using .from() so they default to visible if JS fails
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 80%",
      }
    });

    if (headerRef.current) tl.from(headerRef.current, { opacity: 0, y: 20, duration: 0.6 }, 0);
    if (titleRef.current) {
      const titleWrapper = titleRef.current.parentElement;
      gsap.set(titleWrapper, { overflow: "hidden" });
      tl.from(titleRef.current, { y: "100%", duration: 0.8, ease: "power3.out" }, 0.1);
    }
    if (descRef.current) tl.from(descRef.current, { opacity: 0, y: 20, duration: 0.6 }, 0.3);
    if (techRef.current) tl.from(techRef.current, { opacity: 0, y: 10, duration: 0.6 }, 0.4);
    if (ctaDesktopRef.current) tl.from(ctaDesktopRef.current, { opacity: 0, y: 20, duration: 0.6 }, 0.5);
    if (ctaMobileRef.current) tl.from(ctaMobileRef.current, { opacity: 0, y: 20, duration: 0.6 }, 0.5);

    // 2. Visual Clip reveal
    if (visualWrapperRef.current) {
      tl.from(visualWrapperRef.current, 
        { clipPath: "inset(100% 0 0 0)", duration: 1, ease: "power3.inOut" }, 
        0.2
      );
    }

    // 3. Scrubbed parallax for visual inner (Subtle y translation)
    if (visualInnerRef.current) {
      gsap.fromTo(visualInnerRef.current,
        { y: 30, scale: 0.96 },
        {
          y: -30,
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          }
        }
      );
    }

  }, { scope: containerRef });

  const getPlaceholder = (id: string) => {
    switch (id) {
      case "01": return <VahanPlaceholder />;
      case "02": return <TypographyPlaceholder />;
      case "03": return <MisstakePlaceholder />;
      case "04": return <MontyPlaceholder />;
      default: return <VahanPlaceholder />;
    }
  };

  return (
    <section 
      ref={containerRef} 
      className="project-section w-full py-16 md:py-32 flex flex-col justify-center relative z-10 bg-brand-cream border-t border-brand-black/20"
      style={{ minHeight: '100vh' }}
    >
      <div className="w-full max-w-[1500px] mx-auto grid grid-cols-1 md:grid-cols-[1fr_1.5fr] gap-10 md:gap-24">
        
        {/* Left Column: Info */}
        <div className="flex flex-col justify-center gap-6 md:gap-12">
          
          <div className="flex flex-col gap-4 md:gap-6">
            <div ref={headerRef} className="flex justify-between items-center w-full border-b border-brand-black/10 pb-4">
              <span className="font-mono text-[11px] md:text-[13px] uppercase tracking-widest text-brand-muted">
                PROJECT {project.id}
              </span>
              <span className="font-mono text-[11px] md:text-[13px] uppercase tracking-widest text-brand-muted">
                {project.year}
              </span>
            </div>
            
            <div className="overflow-hidden pb-2 pt-2">
              <h3 ref={titleRef} className="font-display text-[clamp(40px,8vw,90px)] md:text-[clamp(40px,5vw,90px)] uppercase leading-[0.85] tracking-[-0.02em]">
                {project.title}
              </h3>
            </div>
            
            <p ref={descRef} className="text-base md:text-xl font-light leading-relaxed text-brand-black/80 max-w-md mt-2">
              {project.description}
            </p>
            
            <div ref={techRef} className="flex flex-col gap-3 mt-4 md:mt-6">
              <span className="font-mono text-[10px] md:text-[11px] tracking-widest uppercase text-brand-muted">TECHNOLOGIES</span>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech: string, i: number) => (
                  <span key={i} className="text-[10px] md:text-[11px] uppercase font-mono tracking-widest border border-brand-black/10 px-3 py-1.5 rounded-full text-brand-black/70">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
          
          {/* Desktop CTA (Hidden on mobile) */}
          <div ref={ctaDesktopRef} className="hidden md:block mt-4">
            <a 
              href={project.link} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="cta-button group inline-flex items-center gap-4 border border-brand-black rounded-full px-8 py-4 hover:bg-brand-black hover:text-brand-cream transition-colors duration-300 interactable"
            >
              <span className="font-mono text-[12px] md:text-[14px] font-semibold tracking-widest uppercase">
                VIEW PROJECT
              </span>
              <span className="transform group-hover:translate-x-1 transition-transform">→</span>
            </a>
          </div>
          
        </div>

        {/* Right Column: Visual */}
        <div className="w-full flex flex-col items-start md:justify-center">
          <div 
            ref={visualWrapperRef} 
            className="project-visual-wrapper relative w-full aspect-[4/3] md:aspect-[16/10] overflow-hidden rounded-xl bg-[#111]"
          >
            <div 
              ref={visualInnerRef}
              className="absolute inset-0 w-full h-full flex items-center justify-center p-4 md:p-12"
            >
              <div 
                className="w-full h-full transition-transform duration-700 ease-out"
                style={{ transform: isHovered ? 'scale(1.02)' : 'scale(1)' }}
              >
                {getPlaceholder(project.id)}
              </div>
            </div>
            
            {/* Interactive layer to trigger custom cursor view state */}
            <a 
              href={project.link} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="absolute inset-0 z-20 project-card cursor-none block"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <span className="sr-only">View {project.title}</span>
            </a>
          </div>
          
          {/* Mobile CTA (Hidden on desktop) */}
          <div ref={ctaMobileRef} className="md:hidden mt-8 w-full flex justify-start">
            <a 
              href={project.link} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="cta-button group inline-flex items-center gap-4 border border-brand-black rounded-full px-6 py-3 hover:bg-brand-black hover:text-brand-cream transition-colors duration-300 interactable"
            >
              <span className="font-mono text-[11px] font-semibold tracking-widest uppercase">
                VIEW PROJECT
              </span>
              <span className="transform group-hover:translate-x-1 transition-transform">→</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
