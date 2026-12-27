"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Leaf, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { NO_DESCRIPTION_COPY, menuItemById } from "@/lib/menu";
import { getAlternatives, getPairings } from "@/lib/recommend";
import { formatINR } from "@/lib/utils";
import { DietaryTags } from "./DietaryTags";
import { DishArtwork } from "./DishArtwork";
import { useStore } from "./store/StoreProvider";

export function DishModal() {
  const { activeDishId, closeDish, openDish } = useStore();
  const reduce = useReducedMotion();
  const dish = activeDishId ? menuItemById.get(activeDishId) : undefined;
  const closeRef = useRef<HTMLButtonElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!dish) return;
    scrollRef.current?.scrollTo({ top: 0 });

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeDish();
    };
    window.addEventListener("keydown", onKey);
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 90);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(focusTimer);
    };
  }, [dish, closeDish]);

  const pairings = dish ? getPairings(dish, 2) : [];
  const alternatives = dish ? getAlternatives(dish, 3) : [];

  return (
    <AnimatePresence>
      {dish && (
        <motion.div
          key="dish-modal"
          className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-5"
          style={{ perspective: 1200 }}
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduce ? undefined : { opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.24 }}
        >
          <button
            type="button"
            aria-label="Close dish details"
            onClick={closeDish}
            className="absolute inset-0 cursor-default bg-ink/85 backdrop-blur-md"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="dish-modal-title"
            initial={
              reduce ? false : { opacity: 0, y: 44, rotateX: 8, scale: 0.975 }
            }
            animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, y: 26, scale: 0.98 }}
            transition={{ duration: reduce ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[93svh] w-full max-w-5xl overflow-hidden border border-concrete/35 bg-charcoal shadow-[0_40px_100px_-20px_rgba(0,0,0,0.95)] sm:max-h-[90svh]"
          >
            <button
              ref={closeRef}
              type="button"
              onClick={closeDish}
              aria-label="Close dish details"
              className="absolute right-3 top-3 z-30 flex h-10 w-10 items-center justify-center border border-ivory/20 bg-charcoal/90 text-ivory backdrop-blur-md transition-colors hover:border-burnt hover:bg-burnt hover:text-charcoal"
            >
              <X size={19} aria-hidden="true" />
            </button>

            <div
              ref={scrollRef}
              className="no-scrollbar grid max-h-[93svh] overflow-y-auto sm:max-h-[90svh] md:grid-cols-[0.92fr_1.08fr]"
            >
              <div className="relative h-60 overflow-hidden bg-graphite sm:h-72 md:h-auto md:min-h-[540px]">
                {dish.image ? (
                  <>
                    <Image
                      src={dish.image}
                      alt={dish.name}
                      fill
                      sizes="(min-width: 768px) 45vw, 100vw"
                      quality={82}
                      className="object-cover"
                    />
                    <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
                  </>
                ) : (
                  <DishArtwork categoryId={dish.categoryId} name={dish.name} />
                )}
                <span className="absolute left-3 top-3 inline-flex max-w-[calc(100%-5rem)] items-center gap-1.5 truncate bg-charcoal/90 px-2.5 py-1.5 font-heading text-[0.55rem] font-bold uppercase tracking-[0.17em] text-ivory backdrop-blur-sm">
                  {dish.category}
                </span>
              </div>

              <div className="flex flex-col p-5 pt-6 sm:p-7 sm:pt-7">
                <p className="font-heading text-[0.6rem] font-bold uppercase tracking-[0.24em] text-burnt-light">
                  {dish.houseSpecial ? "TCB Special" : "From the menu"}
                </p>
                <h2
                  id="dish-modal-title"
                  className="mt-2 pr-8 font-display text-[2.7rem] uppercase leading-[0.88] tracking-[0.01em] text-ivory sm:text-5xl"
                >
                  {dish.name}
                </h2>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <span className="font-display text-[2.6rem] leading-none text-burnt-light">
                    {formatINR(dish.price)}
                  </span>
                  <DietaryTags item={dish} size="md" />
                </div>

                <p className="mt-4 text-sm leading-relaxed text-ivory/65">
                  {dish.description || NO_DESCRIPTION_COPY}
                </p>

                <div className="mt-5 border border-concrete/25 bg-graphite/45 p-4">
                  <p className="flex items-center gap-2 font-heading text-[0.6rem] font-bold uppercase tracking-[0.22em] text-burnt-light">
                    <Leaf size={12} aria-hidden="true" />
                    Ingredients (general guide)
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ivory/75">
                    {dish.ingredients}
                  </p>
                  <p className="mt-2 text-[0.68rem] leading-relaxed text-ivory/40">
                    General guide only. Ask the café for the full recipe and
                    allergen details.
                  </p>
                </div>

                {pairings.length > 0 && (
                  <div className="mt-6 border-t border-concrete/25 pt-5">
                    <h3 className="font-heading text-[0.62rem] font-bold uppercase tracking-[0.22em] text-burnt-light">
                      Pairs well with
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-ivory/50">
                      {pairings[0].note}
                    </p>
                    <div className="mt-3 grid gap-2">
                      {pairings.map(({ item: pick }) => (
                        <button
                          key={pick.id}
                          type="button"
                          onClick={() => openDish(pick.id)}
                          aria-label={`View details for ${pick.name}`}
                          className="flex items-center gap-3 border border-concrete/25 bg-graphite/45 p-2 text-left transition-colors hover:border-burnt/60"
                        >
                          <span className="relative h-12 w-12 shrink-0 overflow-hidden bg-graphite">
                            {pick.image ? (
                              <Image
                                src={pick.image}
                                alt=""
                                fill
                                sizes="48px"
                                className="object-cover"
                              />
                            ) : (
                              <DishArtwork
                                categoryId={pick.categoryId}
                                name={pick.name}
                                compact
                              />
                            )}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate font-heading text-sm font-semibold text-ivory transition-colors hover:text-burnt-light">
                              {pick.name}
                            </span>
                            <span className="mt-0.5 block font-heading text-xs font-semibold text-ivory/55">
                              {formatINR(pick.price)}
                            </span>
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {alternatives.length > 0 && (
                  <div className="mt-5 border-t border-concrete/25 pt-5">
                    <h3 className="font-heading text-[0.62rem] font-bold uppercase tracking-[0.22em] text-burnt-light">
                      More from {dish.category}
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {alternatives.map((alternative) => (
                        <button
                          key={alternative.id}
                          type="button"
                          onClick={() => openDish(alternative.id)}
                          className="inline-flex items-center gap-2 border border-concrete/30 px-3 py-2 text-left font-heading text-[0.65rem] font-semibold uppercase tracking-[0.07em] text-ivory/70 transition-colors hover:border-burnt hover:text-ivory"
                        >
                          {alternative.name}
                          <span className="text-burnt-light">
                            {formatINR(alternative.price)}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
