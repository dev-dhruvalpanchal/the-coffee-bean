"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { cafe, navLinks } from "@/data/cafe";
import { siteImages } from "@/data/images";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500 ${
          scrolled || menuOpen
            ? "border-concrete/30 bg-charcoal/95 shadow-[0_16px_40px_-24px_rgba(0,0,0,0.9)] backdrop-blur-md"
            : "border-transparent bg-gradient-to-b from-ink/80 via-ink/25 to-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:h-20 lg:px-12">
          <a
            href="#home"
            className="group flex min-w-0 items-center gap-3"
            aria-label={`${cafe.name} — back to top`}
            onClick={() => setMenuOpen(false)}
          >
            <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full ring-1 ring-burnt/70 transition-transform duration-500 group-hover:rotate-6 lg:h-11 lg:w-11">
              <Image
                src={siteImages.logoBadge}
                alt="The Coffee Bean house badge"
                fill
                sizes="44px"
                className="object-cover"
              />
            </span>
            <span className="flex min-w-0 flex-col leading-none">
              <span className="font-display text-[1.45rem] tracking-[0.035em] text-ivory sm:text-[1.65rem] lg:text-[1.8rem]">
                THE COFFEE <span className="text-burnt">BEAN</span>
              </span>
              <span className="mt-1 font-heading text-[0.48rem] font-semibold uppercase tracking-[0.26em] text-ivory/55 sm:text-[0.54rem]">
                Borivali West · Mumbai
              </span>
            </span>
          </a>

          <nav
            className="hidden items-center gap-7 lg:flex xl:gap-9"
            aria-label="Primary navigation"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative py-1 font-heading text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-ivory/75 transition-colors duration-300 hover:text-ivory"
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className="absolute -bottom-0.5 left-0 h-px w-0 bg-burnt transition-all duration-300 group-hover:w-full"
                />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href="#menu"
              className="btn-primary !hidden !px-5 !py-3 !text-[0.68rem] lg:!inline-flex"
            >
              <span>Explore Menu</span>
              <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
            </a>

            <button
              type="button"
              className="relative flex h-11 w-11 items-center justify-center rounded-full border border-ivory/15 bg-ink/30 text-ivory transition-colors hover:border-burnt lg:hidden"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span className="relative block h-4 w-5" aria-hidden="true">
                <span
                  className={`absolute left-0 top-0.5 h-[2px] w-5 bg-current transition-all duration-300 ${
                    menuOpen ? "translate-y-[6px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`absolute left-0 top-[7px] h-[2px] w-5 bg-current transition-all duration-300 ${
                    menuOpen ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`absolute bottom-0.5 left-0 h-[2px] w-5 bg-current transition-all duration-300 ${
                    menuOpen ? "-translate-y-[6px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            key="mobile-nav"
            initial={reduce ? false : { opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -14 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto border-t border-concrete/30 bg-charcoal/[0.98] backdrop-blur-xl lg:hidden"
          >
            <div className="blueprint absolute inset-0 opacity-50" aria-hidden="true" />
            <div className="relative z-10 flex min-h-full flex-col px-5 pb-10 pt-7 sm:px-8">
              <nav aria-label="Mobile navigation" className="flex flex-col">
                {navLinks.map((link, index) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    initial={reduce ? false : { opacity: 0, x: -18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + index * 0.05, duration: 0.4 }}
                    className="group flex items-baseline gap-4 border-b border-concrete/25 py-4"
                  >
                    <span className="font-heading text-[0.62rem] font-bold tracking-[0.2em] text-burnt">
                      0{index + 1}
                    </span>
                    <span className="font-display text-[2.5rem] uppercase leading-none tracking-[0.02em] text-ivory transition-colors group-hover:text-burnt">
                      {link.label}
                    </span>
                  </motion.a>
                ))}
              </nav>

              <a
                href="#menu"
                onClick={() => setMenuOpen(false)}
                className="btn-primary mt-7 w-full"
              >
                <span>Explore the digital menu</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>

              <a
                href="#menu-list"
                onClick={() => setMenuOpen(false)}
                className="btn-outline mt-3 w-full"
              >
                <span>Full menu list</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>

              <div className="mt-7 grid gap-3 text-sm text-ivory/70">
                <a
                  href={cafe.links.directions}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 transition-colors hover:text-burnt"
                >
                  <MapPin size={17} className="mt-0.5 shrink-0 text-burnt" aria-hidden="true" />
                  <span>{cafe.addressOneLine}</span>
                </a>
                <a
                  href={`tel:${cafe.phoneHref}`}
                  className="flex items-center gap-3 transition-colors hover:text-burnt"
                >
                  <Phone size={17} className="shrink-0 text-burnt" aria-hidden="true" />
                  <span>{cafe.phoneDisplay}</span>
                </a>
                <p className="flex items-center gap-3">
                  <Clock size={17} className="shrink-0 text-burnt" aria-hidden="true" />
                  <span>Open daily · {cafe.hours.display}</span>
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
