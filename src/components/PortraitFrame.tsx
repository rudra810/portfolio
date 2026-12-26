"use client";

import Image from "next/image";
import { siteConfig } from "@/data/portfolio";

interface PortraitFrameProps {
  alt?: string;
  className?: string;
  label?: string;
  sublabel?: string;
  priority?: boolean;
}

/**
 * Renders Rudrapratap's authoritative photograph (/images/photo.png, 240x322)
 * via Next.js Image optimization with natural colors and face-centered crop.
 */
export default function PortraitFrame({
  alt = "Portrait of Rudrapratap Singh Rathore",
  className = "",
  label = "RUDRAPRATAP S. RATHORE",
  sublabel = "DEHRADUN · INDIA",
  priority = false,
}: PortraitFrameProps) {
  return (
    <figure className={`group w-full ${className}`}>
      <div className="relative aspect-[240/322] w-full overflow-hidden border border-ivory/15 bg-charcoal-soft shadow-[0_24px_70px_rgba(0,0,0,0.45)] transition-colors duration-500 group-hover:border-sage/60">
        <Image
          src={siteConfig.portraitPath}
          alt={alt}
          width={siteConfig.portraitWidth}
          height={siteConfig.portraitHeight}
          priority={priority}
          sizes="(max-width: 640px) 260px, (max-width: 1024px) 300px, 320px"
          className="h-full w-full object-cover object-[50%_26%] portrait-photo"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-charcoal/55 to-transparent"
        />
      </div>
      <figcaption className="mt-3 flex items-center justify-between gap-2 font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.14em] sm:tracking-[0.16em] text-ivory-muted">
        <span className="truncate">{label}</span>
        <span className="shrink-0 text-sage">{sublabel}</span>
      </figcaption>
    </figure>
  );
}
