"use client";

import { ArrowUp, ExternalLink } from "lucide-react";
import { siteConfig } from "@/data/portfolio";
import { useLenis } from "lenis/react";

export default function Footer() {
  const lenis = useLenis();

  const handleBackToTop = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.1 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="relative z-20 w-full border-t border-ivory/10 bg-charcoal py-10 px-4 sm:px-6 md:px-10 lg:px-14">
      <div className="mx-auto flex max-w-[1440px] 2xl:max-w-[1600px] flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex flex-col gap-1">
          <span className="font-display text-lg font-medium uppercase tracking-[-0.02em] text-ivory">
            {siteConfig.name}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ivory-muted">
            {siteConfig.location} · {siteConfig.coordinates}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-5 font-mono text-[10px] uppercase tracking-[0.18em] text-ivory-muted">
          <a
            href={siteConfig.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-sage transition-colors"
          >
            LinkedIn <ExternalLink className="h-3 w-3" />
          </a>
          <a
            href={siteConfig.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-sage transition-colors"
          >
            GitHub <ExternalLink className="h-3 w-3" />
          </a>
          <a
            href={siteConfig.links.theVahan}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-sage transition-colors"
          >
            The Vahan <ExternalLink className="h-3 w-3" />
          </a>
          <a
            href={siteConfig.links.aavoraGlobal}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-sage transition-colors"
          >
            Aavora Global <ExternalLink className="h-3 w-3" />
          </a>
        </div>

        <button
          type="button"
          onClick={handleBackToTop}
          className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-ivory hover:text-sage transition-colors"
        >
          Back to top
          <ArrowUp className="h-3.5 w-3.5" />
        </button>
      </div>
    </footer>
  );
}
