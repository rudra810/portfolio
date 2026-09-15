"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [cursorState, setCursorState] = useState<"default" | "hover" | "view" | "open">("default");
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  // Use MotionValues for high-performance mouse tracking without React re-renders
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  // Smooth the mouse movement
  const springX = useSpring(mouseX, { damping: 25, stiffness: 300, mass: 0.5 });
  const springY = useSpring(mouseY, { damping: 25, stiffness: 300, mass: 0.5 });

  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsTouchDevice(window.matchMedia("(hover: none) and (pointer: coarse)").matches);
    }
    
    if (isTouchDevice) return;

    const updateMousePosition = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    const handleHoverStart = (e: Event) => {
      const target = e.currentTarget as HTMLElement;
      if (target.classList.contains('project-card')) {
        setCursorState('view');
      } else if (target.classList.contains('cta-button')) {
        setCursorState('open');
      } else {
        setCursorState('hover');
      }
    };
    
    const handleHoverEnd = () => {
      setCursorState('default');
    };

    window.addEventListener("mousemove", updateMousePosition);
    window.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("mouseenter", handleMouseEnter);

    const attachHoverListeners = () => {
      const interactables = document.querySelectorAll(
        "a, button, input, textarea, select, .interactable, .project-card, .cta-button"
      );
      interactables.forEach((el) => {
        el.addEventListener("mouseenter", handleHoverStart);
        el.addEventListener("mouseleave", handleHoverEnd);
      });
    };

    // Use MutationObserver for robust listener attachment rather than simple timeout
    const observer = new MutationObserver(() => {
      attachHoverListeners();
    });
    
    observer.observe(document.body, { childList: true, subtree: true });
    attachHoverListeners(); // Initial attachment

    return () => {
      observer.disconnect();
      window.removeEventListener("mousemove", updateMousePosition);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("mouseenter", handleMouseEnter);

      const interactables = document.querySelectorAll(
        "a, button, input, textarea, select, .interactable, .project-card, .cta-button"
      );
      interactables.forEach((el) => {
        el.removeEventListener("mouseenter", handleHoverStart);
        el.removeEventListener("mouseleave", handleHoverEnd);
      });
    };
  }, [isVisible, isTouchDevice, mouseX, mouseY]);

  if (isTouchDevice) {
    return null;
  }

  // Size mapping based on state to manually offset x/y since we can't use variants seamlessly with motion values
  const sizes = {
    default: 8,
    hover: 24,
    view: 80,
    open: 80
  };
  
  const currentSize = sizes[cursorState];

  return (
    <>
      <motion.div
        className="custom-cursor fixed top-0 left-0 rounded-full pointer-events-none z-[9999] flex items-center justify-center text-brand-black overflow-hidden shadow-xl"
        style={{
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-50%",
          width: currentSize,
          height: currentSize,
          backgroundColor: cursorState === 'open' ? 'var(--brand-accent)' : (cursorState === 'hover' ? 'transparent' : 'var(--brand-cream)'),
          border: cursorState === 'hover' ? '1px solid var(--brand-cream)' : 'none',
          mixBlendMode: (cursorState === 'view' || cursorState === 'open') ? 'normal' : 'difference',
          opacity: isVisible ? 1 : 0
        }}
        transition={{ type: "tween", ease: "backOut", duration: 0.15 }} // Fallback transition for size changes
      >
        <AnimatePresence mode="wait">
          {cursorState === 'view' && (
            <motion.span 
              key="view"
              initial={{ opacity: 0, y: 10 }} 
              animate={{ opacity: 1, y: 0 }} 
              exit={{ opacity: 0, y: -10 }}
              className="text-[10px] font-mono tracking-widest font-bold block"
            >
              VIEW
            </motion.span>
          )}
          {cursorState === 'open' && (
            <motion.span 
              key="open"
              initial={{ opacity: 0, y: 10 }} 
              animate={{ opacity: 1, y: 0 }} 
              exit={{ opacity: 0, y: -10 }}
              className="text-[10px] font-mono tracking-widest font-bold block text-brand-white"
            >
              OPEN
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
