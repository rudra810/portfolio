"use client";

import { portfolioData } from "@/data/portfolio";

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full bg-brand-black text-brand-cream py-8 px-4 md:px-12 z-10 relative">
      <div className="max-w-[1400px] mx-auto border-t border-brand-cream/20 pt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        
        <div className="flex flex-col gap-1">
          <span className="font-display tracking-widest text-lg md:text-xl uppercase">{portfolioData.personal.name}</span>
          <span className="font-mono text-[11px] tracking-widest uppercase text-brand-muted">{portfolioData.personal.role}</span>
        </div>

        <div className="flex gap-16 md:gap-32">
          <div className="flex flex-col gap-1 font-mono text-[11px] tracking-widest text-brand-muted uppercase">
            <span>VERSION 2.0</span>
            <span>&copy; {new Date().getFullYear()}</span>
          </div>

          <div className="flex flex-col gap-1 font-mono text-[11px] tracking-widest text-brand-muted uppercase">
            <span>LAT 28.6139° N</span>
            <span>LON 77.2090° E</span>
          </div>
        </div>
        
        <div className="flex items-center">
          <button 
            onClick={handleScrollToTop}
            className="font-mono text-[11px] tracking-widest uppercase hover:text-brand-accent transition-colors interactable"
          >
            [ BACK TO TOP ]
          </button>
        </div>
        
      </div>
    </footer>
  );
}
