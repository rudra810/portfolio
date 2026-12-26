"use client";

import { useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ExternalLink, X } from "lucide-react";
import type { ProjectScreenshot } from "@/data/portfolio";

interface LightboxProps {
  images: ProjectScreenshot[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (idx: number) => void;
  liveUrl?: string;
}

export default function Lightbox({
  images,
  activeIndex,
  onClose,
  onChangeIndex,
  liveUrl,
}: LightboxProps) {
  const isOpen = activeIndex !== null && images[activeIndex] !== undefined;
  const current = isOpen ? images[activeIndex] : null;
  const hasMultiple = images.length > 1;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (hasMultiple && e.key === "ArrowRight") {
        onChangeIndex((activeIndex + 1) % images.length);
      }
      if (hasMultiple && e.key === "ArrowLeft") {
        onChangeIndex((activeIndex - 1 + images.length) % images.length);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, activeIndex, hasMultiple, images.length, onClose, onChangeIndex]);

  return (
    <AnimatePresence>
      {isOpen && current && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${current.label} screenshot viewer`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[140] flex items-center justify-center bg-charcoal/95 p-4 md:p-8 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-6xl flex-col gap-4 border border-ivory/15 bg-charcoal-soft p-3 sm:p-5"
          >
            {/* Header bar */}
            <div className="flex items-center justify-between gap-4 border-b border-ivory/10 pb-3">
              <div className="min-w-0">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-sage">
                  {current.label}
                  {hasMultiple ? ` · ${activeIndex + 1} / ${images.length}` : ""}
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {liveUrl && (
                  <a
                    href={liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-1.5 border border-ivory/20 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ivory hover:border-sage hover:text-sage transition-colors"
                  >
                    Live Site
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close screenshot viewer"
                  className="inline-flex h-9 w-9 items-center justify-center border border-ivory/20 text-ivory hover:border-sage hover:text-sage transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Full aspect-preserved image */}
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-charcoal">
              <Image
                src={current.src}
                alt={current.alt}
                fill
                sizes="(max-width: 1280px) 95vw, 1120px"
                className="object-contain"
              />
            </div>

            {/* Caption + Controls */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <p className="text-xs sm:text-sm font-light text-ivory/80 max-w-2xl">
                {current.caption}
              </p>

              {hasMultiple && (
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      onChangeIndex((activeIndex - 1 + images.length) % images.length)
                    }
                    aria-label="Previous screenshot"
                    className="inline-flex h-9 w-9 items-center justify-center border border-ivory/20 text-ivory hover:border-sage hover:text-sage transition-colors"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeIndex((activeIndex + 1) % images.length)}
                    aria-label="Next screenshot"
                    className="inline-flex h-9 w-9 items-center justify-center border border-ivory/20 text-ivory hover:border-sage hover:text-sage transition-colors"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
