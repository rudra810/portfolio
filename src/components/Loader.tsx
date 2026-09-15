"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Loader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    // Prevent scrolling while loading
    document.body.style.overflow = "hidden";
    
    // Simulate fast loading
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 50);

    return () => {
      clearInterval(interval);
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      setTimeout(() => {
        setIsFadingOut(true);
        setTimeout(() => {
          document.body.style.overflow = "";
          onComplete();
        }, 600);
      }, 400); // Short pause at 100%
    }
  }, [progress, onComplete]);

  return (
    <AnimatePresence>
      {!isFadingOut && (
        <motion.div
          className="fixed inset-0 z-[1000] flex flex-col items-center justify-center bg-brand-black text-brand-cream"
          initial={{ clipPath: "inset(0 0 0 0)" }}
          exit={{ 
            clipPath: "inset(0 0 100% 0)",
            transition: { 
              duration: 0.6, 
              ease: [0.76, 0, 0.24, 1] 
            } 
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center gap-8"
          >
            <h1 className="font-script text-6xl md:text-8xl text-brand-cream tracking-wider lowercase">
              hello
            </h1>

            <div className="flex flex-col items-center gap-4">
              <div className="relative w-16 h-16 flex items-center justify-center">
                {/* Circular indicator */}
                <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100">
                  <circle 
                    cx="50" cy="50" r="45" 
                    fill="none" 
                    stroke="var(--brand-cream)" 
                    strokeWidth="1" 
                    strokeOpacity="0.2"
                  />
                  <motion.circle 
                    cx="50" cy="50" r="45" 
                    fill="none" 
                    stroke="var(--brand-cream)" 
                    strokeWidth="2"
                    strokeDasharray="283"
                    strokeDashoffset={283 - (283 * Math.min(progress, 100)) / 100}
                    strokeLinecap="round"
                  />
                </svg>
                
                <span className="font-mono text-xs text-brand-cream tracking-widest absolute">
                  {Math.min(progress, 100)}%
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
