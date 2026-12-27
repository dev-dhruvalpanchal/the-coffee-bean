"use client";

import { ArrowUp, Coffee, MapPin, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { cafe } from "@/data/cafe";

export function FloatingActions() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTop = () =>
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });

  return (
    <>
      {/* Desktop floating rail */}
      <div className="fixed bottom-6 right-5 z-40 hidden flex-col items-end gap-2.5 lg:flex">
        {scrolled && (
          <button
            type="button"
            onClick={scrollTop}
            aria-label="Back to top"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-concrete/40 bg-charcoal/90 text-ivory shadow-[0_14px_30px_-14px_rgba(0,0,0,0.9)] backdrop-blur-md transition-colors hover:border-burnt hover:text-burnt-light"
          >
            <ArrowUp size={17} aria-hidden="true" />
          </button>
        )}
        <a
          href={cafe.links.directions}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Get directions to The Coffee Bean"
          className="flex h-12 items-center gap-2 rounded-full border border-burnt bg-burnt pl-4 pr-5 font-heading text-[0.62rem] font-bold uppercase tracking-[0.14em] text-charcoal shadow-[0_18px_36px_-14px_rgba(198,107,61,0.8)] transition-colors hover:border-ivory hover:bg-ivory"
        >
          <MapPin size={17} aria-hidden="true" />
          Directions
        </a>
        <a
          href={`tel:${cafe.phoneHref}`}
          aria-label={`Call The Coffee Bean at ${cafe.phoneDisplay}`}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-concrete/40 bg-charcoal/90 text-ivory shadow-[0_14px_30px_-14px_rgba(0,0,0,0.9)] backdrop-blur-md transition-colors hover:border-burnt hover:text-burnt-light"
        >
          <Phone size={17} aria-hidden="true" />
        </a>
      </div>

      {/* Mobile bottom bar */}
      <nav
        aria-label="Quick actions"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-concrete/35 bg-charcoal/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
      >
        <div className="grid h-16 grid-cols-4">
          <a
            href={`tel:${cafe.phoneHref}`}
            className="flex flex-col items-center justify-center gap-1 text-burnt-light"
          >
            <Phone size={19} aria-hidden="true" />
            <span className="font-heading text-[0.5rem] font-bold uppercase tracking-[0.12em]">
              Call
            </span>
          </a>
          <a
            href={cafe.links.directions}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center gap-1 text-ivory/70 transition-colors hover:text-burnt-light"
          >
            <MapPin size={19} aria-hidden="true" />
            <span className="font-heading text-[0.5rem] font-bold uppercase tracking-[0.12em]">
              Directions
            </span>
          </a>
          <a
            href="#menu-list"
            className="flex flex-col items-center justify-center gap-1 text-burnt-light"
          >
            <Coffee size={19} aria-hidden="true" />
            <span className="font-heading text-[0.5rem] font-bold uppercase tracking-[0.12em]">
              Menu list
            </span>
          </a>
          <button
            type="button"
            onClick={scrollTop}
            className="flex flex-col items-center justify-center gap-1 text-ivory/70 transition-colors hover:text-burnt-light"
          >
            <ArrowUp size={19} aria-hidden="true" />
            <span className="font-heading text-[0.5rem] font-bold uppercase tracking-[0.12em]">
              Top
            </span>
          </button>
        </div>
      </nav>
    </>
  );
}
