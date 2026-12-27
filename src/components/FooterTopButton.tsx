"use client";

import { ArrowUp } from "lucide-react";

export function FooterTopButton() {
  return (
    <button
      type="button"
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "auto"
            : "smooth",
        })
      }
      className="inline-flex items-center gap-2 border border-ivory/20 px-4 py-3 font-heading text-[0.6rem] font-bold uppercase tracking-[0.16em] text-ivory/70 transition-colors hover:border-burnt hover:text-burnt-light"
    >
      Back to top
      <ArrowUp size={14} aria-hidden="true" />
    </button>
  );
}
