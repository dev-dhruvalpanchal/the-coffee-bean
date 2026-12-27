"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import { galleryFilters, galleryImages } from "@/data/gallery";
import { cn } from "@/lib/utils";
import { Reveal } from "./ui/Reveal";
import { SectionLabel } from "./ui/SectionLabel";

type GalleryFilter = (typeof galleryFilters)[number];

const SPAN_CLASS: Record<string, string> = {
  portrait: "sm:row-span-2 aspect-[3/4]",
  landscape: "aspect-[4/3]",
  square: "aspect-square",
};

export function Gallery() {
  const [filter, setFilter] = useState<GalleryFilter>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const reduce = useReducedMotion();

  const items = useMemo(
    () =>
      filter === "All"
        ? galleryImages
        : galleryImages.filter((image) => image.category === filter),
    [filter]
  );

  const active = activeIndex !== null ? items[activeIndex] : null;

  const close = useCallback(() => setActiveIndex(null), []);
  const step = useCallback(
    (direction: number) => {
      setActiveIndex((current) => {
        if (current === null) return current;
        return (current + direction + items.length) % items.length;
      });
    },
    [items.length]
  );

  useEffect(() => {
    if (activeIndex === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [activeIndex, close, step]);

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="grain relative overflow-hidden bg-ink py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="blueprint absolute inset-0 opacity-30"
      />
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-7 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionLabel index="07">Gallery</SectionLabel>
            <h2
              id="gallery-heading"
              className="mt-5 font-display text-[clamp(3.4rem,8vw,7.2rem)] uppercase leading-[0.84] tracking-[0.01em] text-ivory"
            >
              Inside
              <br />
              <span className="text-burnt">the café.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pb-2">
            <p className="max-w-md text-sm leading-relaxed text-ivory/65 md:text-base">
              Real photos from the café, plus the café&apos;s public Zomato
              listing and official website. Tap any photo to open it larger.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {galleryFilters.map((option) => {
                const activeFilter = filter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={activeFilter}
                    onClick={() => {
                      setFilter(option);
                      setActiveIndex(null);
                    }}
                    className={cn(
                      "border px-3.5 py-2 font-heading text-[0.62rem] font-bold uppercase tracking-[0.13em] transition-colors duration-300",
                      activeFilter
                        ? "border-burnt bg-burnt text-charcoal"
                        : "border-concrete/35 text-ivory/65 hover:border-burnt/60 hover:text-ivory"
                    )}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <Reveal className="mt-10" y={20}>
          <div className="grid auto-rows-[auto] grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {items.map((image, index) => (
              <button
                key={image.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Open photo: ${image.caption}`}
                className={cn(
                  "group relative block w-full overflow-hidden border border-concrete/25 bg-graphite text-left",
                  SPAN_CLASS[image.span]
                )}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  quality={82}
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 transition-transform duration-700 [transform:perspective(900px)_rotateX(0deg)] group-hover:[transform:perspective(900px)_rotateX(3deg)_scale(1.02)] motion-reduce:group-hover:[transform:none]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent"
                />
                <span className="pointer-events-none absolute left-3 top-3 inline-flex items-center gap-1.5 border border-ivory/20 bg-charcoal/75 px-2 py-1 font-heading text-[0.52rem] font-bold uppercase tracking-[0.16em] text-ivory/80 backdrop-blur-sm">
                  {image.category}
                </span>
                <span className="pointer-events-none absolute right-3 top-3 flex h-8 w-8 items-center justify-center border border-ivory/20 bg-charcoal/70 text-ivory opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Expand size={14} aria-hidden="true" />
                </span>
                <span className="pointer-events-none absolute inset-x-4 bottom-3 font-display text-2xl uppercase leading-none text-ivory">
                  {image.caption}
                </span>
              </button>
            ))}
          </div>
        </Reveal>

        <p className="mt-5 text-[0.7rem] text-ivory/40">
          Photos shared by the café and real photos from its public pages.
          Tap a photo to see it larger.
        </p>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            key="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={active.caption}
            className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-8"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.22 }}
          >
            <button
              type="button"
              aria-label="Close photo viewer"
              onClick={close}
              className="absolute inset-0 cursor-default bg-ink/95 backdrop-blur-md"
            />

            <button
              type="button"
              onClick={close}
              aria-label="Close photo viewer"
              className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center border border-ivory/25 text-ivory transition-colors hover:border-burnt hover:bg-burnt hover:text-charcoal sm:right-8 sm:top-8"
            >
              <X size={20} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous photo"
              className="absolute left-3 z-20 flex h-11 w-11 items-center justify-center border border-ivory/25 bg-charcoal/60 text-ivory transition-colors hover:border-burnt hover:bg-burnt hover:text-charcoal sm:left-8"
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next photo"
              className="absolute right-3 z-20 flex h-11 w-11 items-center justify-center border border-ivory/25 bg-charcoal/60 text-ivory transition-colors hover:border-burnt hover:bg-burnt hover:text-charcoal sm:right-8"
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>

            <motion.figure
              key={active.id}
              initial={reduce ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduce ? undefined : { opacity: 0, scale: 0.98 }}
              transition={{ duration: reduce ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex max-h-full w-full max-w-4xl flex-col"
            >
              <div className="relative h-[62svh] w-full overflow-hidden border border-concrete/30 bg-graphite sm:h-[70svh]">
                <Image
                  src={active.src}
                  alt={active.alt}
                  fill
                  sizes="90vw"
                  quality={88}
                  className="object-contain"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between gap-4">
                <span className="font-heading text-sm font-semibold text-ivory">
                  {active.caption}
                </span>
                <span className="font-heading text-[0.6rem] font-bold uppercase tracking-[0.18em] text-ivory/50">
                  {(activeIndex ?? 0) + 1} / {items.length} · {active.category}
                </span>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
