"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  
  const creativeRef = useRef<HTMLHeadingElement>(null);
  const developerRef = useRef<HTMLHeadingElement>(null);
  const meta1Ref = useRef<HTMLDivElement>(null);
  const meta2Ref = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!containerRef.current || !stickyRef.current) return;
    
    // We want the hero animation to scrub as we scroll down
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      }
    });

    // Parallax typography
    tl.to(creativeRef.current, { y: -150, scale: 0.95 }, 0);
    tl.to(developerRef.current, { y: -50 }, 0);
    
    // Parallax metadata
    tl.to(meta1Ref.current, { y: -200 }, 0);
    tl.to(meta2Ref.current, { y: -300 }, 0);
    tl.to(dotRef.current, { y: -200 }, 0);

    // Clip path reveal of the next section
    tl.to(stickyRef.current, { 
      clipPath: "inset(0 0 100% 0)", 
      ease: "none"
    }, 0);

  }, { scope: containerRef });

  return (
    <section 
      id="hero"
      ref={containerRef}
      className="relative h-[120vh] w-full bg-brand-black"
    >
      <div 
        ref={stickyRef}
        className="sticky top-0 h-screen w-full bg-brand-cream text-brand-black overflow-hidden flex flex-col justify-center"
        style={{ clipPath: "inset(0 0 0% 0)" }}
      >
        {/* Subtle noise */}
        <div className="noise-bg absolute inset-0 mix-blend-overlay"></div>

        {/* Small Metadata */}
        <motion.div 
          ref={meta1Ref}
          className="absolute top-[15%] right-[5%] md:right-[10%] flex flex-col items-end gap-1 text-[11px] md:text-[13px] font-mono uppercase tracking-widest text-brand-black/80 z-20"
        >
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 1 }}>RUDRAPRATAP SINGH RATHORE</motion.span>
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 1 }}>Full-Stack Developer</motion.span>
        </motion.div>

        <motion.div 
          ref={meta2Ref}
          className="absolute bottom-[25%] md:bottom-[20%] left-[5%] md:left-[10%] flex flex-col items-start gap-1 text-[11px] md:text-[13px] font-mono uppercase tracking-widest text-brand-black/80 z-20"
        >
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0, duration: 1 }}>Based in India</motion.span>
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1, duration: 1 }}>Available for select projects</motion.span>
        </motion.div>

        {/* Tiny circle indicator */}
        <motion.div
          ref={dotRef}
          className="absolute top-[20%] left-[5%] md:left-[10%] w-3 h-3 md:w-4 md:h-4 bg-brand-accent rounded-full z-20"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1.2, type: "spring", stiffness: 200, damping: 10 }}
        />

        {/* Main Typography */}
        <div className="absolute inset-0 w-full h-full z-10 flex flex-col justify-center px-2 md:px-8 overflow-hidden pointer-events-none">
          
          <div className="w-full flex justify-start -mb-2 md:-mb-6">
            <motion.h1 
              ref={creativeRef}
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.2, delay: 0.5, ease: [0.76, 0, 0.24, 1] }}
              className="font-display text-[clamp(100px,16vw,260px)] leading-[0.75] tracking-[-0.03em] uppercase whitespace-nowrap"
            >
              CREATIVE
            </motion.h1>
          </div>

          <div className="w-full flex justify-end">
            <motion.h1 
              ref={developerRef}
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.2, delay: 0.65, ease: [0.76, 0, 0.24, 1] }}
              className="font-display text-[clamp(100px,16vw,260px)] leading-[0.75] tracking-[-0.03em] uppercase whitespace-nowrap"
            >
              DEVELOPER
            </motion.h1>
          </div>
          
        </div>
      </div>
    </section>
  );
}
