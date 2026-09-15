"use client";

import { useRef, useState } from "react";
import { portfolioData } from "@/data/portfolio";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Contact() {
  const containerRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const buttonRef = useRef<HTMLAnchorElement>(null);
  
  const [buttonPos, setButtonPos] = useState({ x: 0, y: 0 });
  
  useGSAP(() => {
    if (!containerRef.current) return;

    // Subtle parallax for the whole contact section wrapper
    if (wrapperRef.current) {
      gsap.fromTo(wrapperRef.current,
        { y: "-10%" },
        {
          y: "0%",
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom bottom",
            scrub: true,
          }
        }
      );
    }

    // Reveal animation for the heading
    if (headingRef.current) {
      gsap.fromTo(headingRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 60%",
          }
        }
      );
    }

  }, { scope: containerRef });

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!buttonRef.current) return;
    
    const rect = buttonRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    setButtonPos({ x: x * 0.3, y: y * 0.3 });
  };

  const handleMouseLeave = () => {
    setButtonPos({ x: 0, y: 0 });
  };

  return (
    <section id="contact" ref={containerRef} className="relative min-h-[80vh] w-full bg-brand-black text-brand-cream overflow-hidden z-50">
      <div className="noise-bg absolute inset-0 mix-blend-overlay"></div>
      
      <div ref={wrapperRef} className="absolute inset-0 w-full h-full flex flex-col justify-center px-4 md:px-12 pt-20 pb-10">
        
        <div className="max-w-[1400px] mx-auto w-full relative z-10 flex flex-col gap-12 md:gap-24">
          
          <div className="text-center md:text-left flex flex-col items-start gap-4">
            <span className="font-mono text-[11px] md:text-[13px] tracking-widest uppercase text-brand-muted">
              CONTACT
            </span>
            <h2 ref={headingRef} className="font-display text-[clamp(40px,10vw,160px)] md:text-[clamp(60px,10vw,160px)] leading-[0.85] md:leading-[0.8] tracking-[-0.03em] uppercase mb-6 max-w-[100vw] break-words">
              LET'S CREATE<br/>SOMETHING<br/>MEANINGFUL.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-end border-t border-brand-cream/10 pt-10">
            
            <div className="md:col-span-8 flex flex-col md:flex-row gap-16 md:gap-32">
              <div className="flex flex-col gap-3">
                <span className="font-mono text-[11px] md:text-[13px] tracking-widest uppercase text-brand-muted">Email</span>
                <a href={`mailto:${portfolioData.personal.email}`} className="text-xl md:text-3xl font-light hover:italic hover:text-brand-accent transition-colors duration-300 interactable break-all">
                  {portfolioData.personal.email}
                </a>
              </div>
              
              <div className="flex flex-col gap-3">
                <span className="font-mono text-[11px] md:text-[13px] tracking-widest uppercase text-brand-muted">Socials</span>
                <div className="flex gap-6">
                  <a href={portfolioData.personal.linkedin} target="_blank" rel="noopener noreferrer" className="text-base md:text-lg hover:italic hover:text-brand-accent transition-colors interactable">LinkedIn</a>
                  <a href={portfolioData.personal.github} target="_blank" rel="noopener noreferrer" className="text-base md:text-lg hover:italic hover:text-brand-accent transition-colors interactable">GitHub</a>
                </div>
              </div>
            </div>

            <div className="md:col-span-4 flex justify-start md:justify-end">
              <a 
                ref={buttonRef}
                href={`mailto:${portfolioData.personal.email}`}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className="group relative flex items-center justify-center w-32 h-32 md:w-48 md:h-48 bg-brand-cream text-brand-black rounded-full hover:bg-brand-accent hover:text-brand-cream transition-colors duration-500 interactable"
                style={{
                  transform: `translate(${buttonPos.x}px, ${buttonPos.y}px)`,
                  transition: 'transform 0.1s ease-out, background-color 0.5s, color 0.5s'
                }}
              >
                <span className="font-mono text-[11px] md:text-[13px] uppercase tracking-widest text-center group-hover:scale-110 transition-transform duration-500">
                  LET'S<br/>TALK →
                </span>
              </a>
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
}
