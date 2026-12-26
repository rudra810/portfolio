"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { useReducedMotionPref } from "@/hooks/useReducedMotion";

const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";

function subscribePointer(callback: () => void) {
  const mql = window.matchMedia(FINE_POINTER_QUERY);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getPointerSnapshot() {
  return window.matchMedia(FINE_POINTER_QUERY).matches;
}

function getServerPointerSnapshot() {
  return false;
}

type CursorVariant = "default" | "link" | "view" | "explore";

export default function CustomCursor() {
  const hasFinePointer = useSyncExternalStore(
    subscribePointer,
    getPointerSnapshot,
    getServerPointerSnapshot
  );
  const reducedMotion = useReducedMotionPref();
  const [variant, setVariant] = useState<CursorVariant>("default");
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, { damping: 28, stiffness: 360, mass: 0.4 });
  const springY = useSpring(mouseY, { damping: 28, stiffness: 360, mass: 0.4 });

  useEffect(() => {
    if (!hasFinePointer || reducedMotion) return;

    const onMove = (e: PointerEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) {
        setVariant("default");
        return;
      }

      const cursorZone = target.closest<HTMLElement>("[data-cursor]");
      if (cursorZone) {
        const mode = cursorZone.dataset.cursor as CursorVariant;
        setVariant(mode === "view" || mode === "explore" || mode === "link" ? mode : "link");
      } else if (target.closest("a, button, [role='button'], input, textarea, select")) {
        setVariant("link");
      } else {
        setVariant("default");
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [hasFinePointer, reducedMotion, mouseX, mouseY]);

  if (!hasFinePointer || reducedMotion) return null;

  const sizeMap: Record<CursorVariant, number> = {
    default: 10,
    link: 34,
    view: 76,
    explore: 82,
  };

  const size = sizeMap[variant];
  const label = variant === "view" ? "VIEW" : variant === "explore" ? "OPEN" : null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 z-[110] pointer-events-none flex items-center justify-center rounded-full"
      style={{
        x: springX,
        y: springY,
        translateX: "-50%",
        translateY: "-50%",
        opacity: visible ? 1 : 0,
      }}
      animate={{
        width: size,
        height: size,
        backgroundColor: label
          ? "rgba(143, 163, 139, 0.94)"
          : variant === "link"
            ? "rgba(242, 237, 228, 0.1)"
            : "rgba(242, 237, 228, 0.9)",
        borderColor: variant === "link" ? "rgba(143, 163, 139, 0.9)" : "transparent",
        borderWidth: variant === "link" ? 1 : 0,
      }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
    >
      <AnimatePresence mode="wait">
        {label && (
          <motion.span
            key={label}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.14 }}
            className="font-mono text-[10px] font-semibold tracking-[0.18em] text-charcoal"
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
