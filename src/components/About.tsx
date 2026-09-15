"use client";

import { useRef } from "react";
import { portfolioData } from "@/data/portfolio";
import Image from "next/image";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const imgWrapperRef = useRef<HTMLDivElement>(null);
  const imgInnerRef = useRef<HTMLDivElement>(null);
  const textColRef = useRef<HTMLDivElement>(null);
  const wordsRef = useRef<HTMLHeadingElement>(null);

  useGSAP(() => {
    if (!containerRef.current) return;

    // Portrait parallax and text parallax
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      }
    });

    if (imgWrapperRef.current) {
      tl.fromTo(imgWrapperRef.current, { y: 150 }, { y: -150 }, 0);
    }
    if (imgInnerRef.current) {
      tl.fromTo(imgInnerRef.current, { scale: 1.1 }, { scale: 1 }, 0);
    }
    if (textColRef.current) {
      tl.fromTo(textColRef.current, { y: -50 }, { y: 50 }, 0);
    }

    // Title reveal animation (replaces Framer Motion whileInView)
    if (wordsRef.current) {
      const chars = wordsRef.current.querySelectorAll(".about-word");
      gsap.fromTo(chars, 
        { y: "100%" }, 
        {
          y: "0%",
          duration: 0.8,
          stagger: 0.05,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 70%",
          }
        }
      );
    }

  }, { scope: containerRef });

  const words = portfolioData.personal.aboutStatement.split(" ");

  return (
    <section 
      id="about" 
      ref={containerRef}
      className="relative min-h-screen w-full bg-brand-black text-brand-cream py-32 px-4 md:px-12 flex flex-col justify-center overflow-hidden z-20"
    >
      <div className="noise-bg absolute inset-0 mix-blend-overlay"></div>
      
      <div className="max-w-[1400px] mx-auto w-full relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">
        
        {/* Top Text Section */}
        <div className="md:col-span-12 mb-10 md:mb-16">
          <span className="font-mono text-[11px] md:text-[13px] tracking-widest uppercase text-brand-muted mb-8 block">
            ABOUT ME
          </span>
          <h2 ref={wordsRef} className="font-display text-[clamp(70px,12vw,220px)] tracking-[-0.02em] leading-[0.85] uppercase max-w-6xl">
            {words.map((word, i) => (
              <span key={i} className="inline-block overflow-hidden mr-2 md:mr-4">
                <span className="about-word inline-block translate-y-full">
                  {word}&nbsp;
                </span>
              </span>
            ))}
          </h2>
        </div>

        {/* Info & Portrait Section */}
        <div ref={textColRef} className="md:col-span-4 md:col-start-2 flex flex-col justify-end gap-16 order-2 md:order-1 pt-10 md:pt-0">
          <p className="text-base md:text-xl font-light leading-relaxed text-brand-cream/90 max-w-sm">
            {portfolioData.personal.aboutDescription}
          </p>

          <div className="flex flex-col gap-3">
            <span className="font-mono text-[9px] tracking-widest uppercase text-brand-muted border-b border-brand-cream/20 pb-2 mb-2 inline-block max-w-[150px]">
              FOCUS
            </span>
            {portfolioData.personal.focus?.map((item, i) => (
              <span key={i} className="font-mono text-[11px] uppercase tracking-wider text-brand-cream/80">
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Large Editorial Portrait */}
        <div className="md:col-span-6 md:col-start-7 relative order-1 md:order-2">
          <div className="relative w-full aspect-[4/5] md:aspect-[3/4] overflow-hidden grayscale contrast-125 interactable group">
            
            {/* Parallax Container inside clipping viewport */}
            <div 
              ref={imgWrapperRef}
              className="absolute inset-[-15%] w-[130%] h-[130%]"
            >
              <div className="absolute inset-0 bg-brand-black/10 group-hover:bg-transparent transition-all duration-700 z-10 mix-blend-multiply"></div>
              {/* Adding heavy noise over image for editorial feel */}
              <div className="noise-bg absolute inset-0 mix-blend-overlay z-20 opacity-60 pointer-events-none"></div>
              
              <div ref={imgInnerRef} className="w-full h-full origin-bottom">
                <Image 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop" 
                  alt="Portrait"
                  width={1200}
                  height={1600}
                  className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-[1.5s] ease-out filter brightness-90"
                />
              </div>
            </div>
            
            {/* Editorial accents */}
            <div className="absolute top-4 left-4 z-30 font-mono text-[8px] text-brand-cream tracking-widest opacity-50 mix-blend-difference pointer-events-none">IMG_001</div>
            <div className="absolute bottom-4 right-4 z-30 font-mono text-[8px] text-brand-cream tracking-widest opacity-50 mix-blend-difference pointer-events-none">35MM</div>
          </div>
        </div>

      </div>
    </section>
  );
}
