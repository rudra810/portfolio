"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    // Trigger once on mount
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 1 }}
      className={`fixed top-0 left-0 w-full z-[100] p-4 md:p-8 flex justify-between items-start transition-all duration-500 pointer-events-none mix-blend-difference text-brand-cream`}
      style={{ opacity: isScrolled ? 0.3 : 1, transform: isScrolled ? 'translateY(-5px)' : 'translateY(0)' }}
    >
      <div className="flex flex-col gap-1 pointer-events-auto interactable cursor-pointer" onClick={() => handleScrollTo('hero')}>
        <div className="flex items-center gap-2">
          <span className="font-mono text-[9px] uppercase tracking-widest leading-none">Portfolio × Developer</span>
        </div>
        <div className="flex items-center gap-1.5 text-[10px] font-mono lowercase tracking-wider text-brand-cream/70 leading-none mt-0.5">
          <span className="italic">flex</span>
          <span className="text-[#3EC878] text-[8px] flex items-center justify-center">✓</span>
        </div>
      </div>

      <div className="hidden md:flex flex-col items-end gap-1.5 text-[12px] font-mono tracking-widest uppercase pointer-events-auto">
        {['About', 'Expertise', 'Work', 'Contact'].map((item) => (
          <button 
            key={item} 
            className="hover:text-brand-accent transition-colors duration-300 interactable"
            onClick={() => handleScrollTo(item.toLowerCase())}
          >
            {item}
          </button>
        ))}
      </div>
      
      {/* Mobile Menu Toggle */}
      <div className="md:hidden pointer-events-auto interactable">
        <button className="font-mono text-[9px] uppercase tracking-widest">Menu</button>
      </div>
    </motion.nav>
  );
}
