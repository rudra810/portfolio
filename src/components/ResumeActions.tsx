"use client";

import Link from "next/link";
import { ArrowLeft, Printer } from "lucide-react";

export default function ResumeActions() {
  return (
    <div className="no-print mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-ivory/15 pb-6">
      <Link
        href="/"
        className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-ivory-muted hover:text-sage transition-colors"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Portfolio
      </Link>

      <button
        type="button"
        onClick={() => window.print()}
        className="inline-flex items-center gap-2 bg-ivory px-5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-charcoal hover:bg-sage transition-colors"
      >
        <Printer className="h-3.5 w-3.5" />
        Save / Print PDF
      </button>
    </div>
  );
}
