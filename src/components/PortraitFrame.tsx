"use client";

import { useState } from "react";
import { siteConfig } from "@/data/portfolio";

interface PortraitFrameProps {
  alt?: string;
  className?: string;
  label?: string;
  sublabel?: string;
  priority?: boolean;
}

/**
 * Renders Rudrapratap's real photograph from /images/rudra.jpg with editorial grading.
 * If the image asset has not yet been placed at public/images/rudra.jpg, gracefully
 * displays an intentional architectural studio monogram plate — never a broken icon
 * and never a stock stranger.
 */
export default function PortraitFrame({
  alt = "Rudrapratap Singh Rathore",
  className = "",
  label = "RUDRAPRATAP S. RATHORE",
  sublabel = "DEHRADUN · INDIA",
  priority = false,
}: PortraitFrameProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`group relative overflow-hidden bg-charcoal-soft border border-ivory/12 ${className}`}
    >
      {!failed ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={siteConfig.portraitPath}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover object-top portrait-grade group-hover:scale-[1.03]"
        />
      ) : (
        <div className="relative flex h-full w-full flex-col justify-between p-6 md:p-8 bg-gradient-to-b from-[#171916] via-[#111310] to-[#0d0e0d]">
          <div className="ambient-sage absolute -top-20 -right-16 h-64 w-64 rounded-full pointer-events-none" />
          <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.2em] uppercase text-ivory-muted">
            <span>Portrait Plate</span>
            <span className="text-sage">01</span>
          </div>

          <div className="my-auto flex flex-col items-center justify-center py-8 text-center">
            <span className="font-display text-[clamp(4rem,9vw,7.5rem)] font-bold leading-none tracking-[-0.06em] text-ivory/90 select-none">
              RSR
            </span>
            <span className="mt-3 font-serif italic text-lg text-sage/90">
              Founder &amp; Builder
            </span>
            <div className="mt-6 h-px w-12 bg-ivory/20" />
            <span className="mt-4 font-mono text-[10px] tracking-[0.18em] uppercase text-ivory-muted/80 max-w-[200px] leading-relaxed">
              Add portrait at public/images/rudra.jpg
            </span>
          </div>

          <div className="flex items-center justify-between border-t border-ivory/10 pt-3 font-mono text-[9px] tracking-[0.2em] uppercase text-ivory-muted">
            <span>{label}</span>
            <span>{sublabel}</span>
          </div>
        </div>
      )}

      {/* Subtle atmospheric bottom vignette for contrast */}
      {!failed && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-charcoal/80 via-charcoal/25 to-transparent" />
      )}
    </div>
  );
}
