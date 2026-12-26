"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useReducedMotionPref } from "@/hooks/useReducedMotion";

/**
 * Non-blocking editorial intro curtain.
 * IMPORTANT: The full portfolio renders immediately underneath in SSR HTML, so search engines,
 * slow networks, and hydrated clients NEVER get stuck on a blank "hello / 0%" screen.
 */
export default function Loader() {
  const reducedMotion = useReducedMotionPref();
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (reducedMotion) {
      const id = window.setTimeout(() => setVisible(false), 0);
      return () => window.clearTimeout(id);
    }

    const start = performance.now();
    const duration = 850;
    let rafId = 0;
    let hideTimeoutId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      // Smooth cubic ease-out
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        hideTimeoutId = window.setTimeout(() => setVisible(false), 180);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    // Hard failsafe: guarantee dismissal no matter what happens
    const failsafe = window.setTimeout(() => {
      setProgress(100);
      setVisible(false);
    }, 1800);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(hideTimeoutId);
      window.clearTimeout(failsafe);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="presentation"
          aria-hidden="true"
          className="fixed inset-0 z-[120] flex flex-col justify-between bg-charcoal px-6 py-8 md:px-12 md:py-10 text-ivory pointer-events-none"
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{
            clipPath: "inset(0% 0% 100% 0%)",
            transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] },
          }}
        >
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-ivory-muted">
            <span>Rudrapratap Singh Rathore</span>
            <span>Portfolio</span>
          </div>

          <div className="flex flex-col gap-5 max-w-4xl">
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[clamp(2.5rem,8vw,6.5rem)] font-semibold uppercase leading-[0.9] tracking-[-0.04em]"
            >
              Building ideas
              <br />
              <span className="font-serif italic font-normal lowercase tracking-[-0.01em] text-sage">
                into products.
              </span>
            </motion.p>
          </div>

          <div className="flex flex-col gap-3">
            <div className="h-px w-full bg-ivory/12 overflow-hidden">
              <div
                className="h-full bg-sage transition-[width] duration-75 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.2em] uppercase text-ivory-muted">
              <span>Dehradun, India</span>
              <span className="tabular-nums text-ivory">{String(progress).padStart(3, "0")}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
