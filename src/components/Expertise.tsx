"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Expertise() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!containerRef.current) return;
    
    const rows = containerRef.current.querySelectorAll(".expertise-row");
    
    gsap.fromTo(rows, 
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
        }
      }
    );
  }, { scope: containerRef });

  return (
    <section id="expertise" ref={containerRef} className="relative min-h-[70vh] w-full bg-brand-black text-brand-cream py-32 px-4 md:px-12 overflow-hidden border-t border-brand-cream/10 z-30">
      <div className="max-w-[1400px] mx-auto w-full relative z-10">
        
        <div className="mb-20 md:mb-32">
          <h2 className="font-display text-[clamp(70px,12vw,220px)] leading-[0.8] tracking-[-0.03em] uppercase opacity-90 max-w-2xl">
            MY<br/>EXPERTISE
          </h2>
        </div>

        <div className="flex flex-col border-t border-brand-cream/10">
          {portfolioData.expertise.map((item, index) => (
            <div 
              key={item.id}
              className="expertise-row group relative border-b border-brand-cream/10 py-6 md:py-10 interactable cursor-pointer opacity-0"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Background fill on hover (Inversion) */}
              <AnimatePresence>
                {hoveredIndex === index && (
                  <motion.div 
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    exit={{ scaleY: 0 }}
                    transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
                    className="absolute inset-0 bg-brand-cream origin-bottom -z-10"
                  />
                )}
              </AnimatePresence>

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 md:gap-0 relative z-10 px-2 md:px-6 transition-colors duration-300"
                   style={{ color: hoveredIndex === index ? 'var(--brand-black)' : 'var(--brand-cream)' }}>
                
                <div className="flex items-start md:items-center gap-6 md:gap-16 w-full md:w-auto">
                  <span className="font-mono text-[9px] md:text-[10px] tracking-widest mt-2 md:mt-0 opacity-50 group-hover:opacity-100 transition-opacity">
                    {item.id}
                  </span>
                  
                  <motion.h3 
                    className="font-display text-4xl md:text-7xl tracking-[-0.02em] uppercase"
                    animate={{ x: hoveredIndex === index ? 20 : 0 }}
                    transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
                  >
                    {item.title}
                  </motion.h3>
                </div>

                <div className="flex items-center justify-between md:justify-end w-full md:w-auto md:gap-20">
                  <motion.div 
                    initial={{ opacity: 0.5, height: "auto" }}
                    animate={{ 
                      opacity: hoveredIndex === index ? 1 : 0.5, 
                      y: hoveredIndex === index ? 0 : 4
                    }}
                    className="flex flex-col"
                  >
                    {item.details.split(' / ').map((tech, i) => (
                      <span key={i} className="font-mono text-[10px] md:text-[11px] tracking-widest uppercase text-left md:text-right leading-relaxed">
                        {tech}
                      </span>
                    ))}
                  </motion.div>
                  
                  {/* Arrow Indicator */}
                  <motion.div
                    animate={{ 
                      rotate: hoveredIndex === index ? 45 : 0,
                      scale: hoveredIndex === index ? 1.2 : 1
                    }}
                    transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
                    className="hidden md:flex items-center justify-center w-12 h-12 rounded-full border border-current opacity-30 group-hover:opacity-100 transition-opacity"
                  >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M1 13L13 1M13 1H4M13 1V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter"/>
                    </svg>
                  </motion.div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
