"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ChevronDown, List, UtensilsCrossed } from "lucide-react";
import { useState } from "react";
import { menuCategories, menuStats } from "@/lib/menu";
import { formatINR } from "@/lib/utils";
import { SectionLabel } from "./ui/SectionLabel";

// A print-style menu list: every item, its price and its ingredient guide.
// The list stays closed until the visitor clicks "View full menu".
export function MenuList() {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  return (
    <section
      id="menu-list"
      aria-labelledby="menu-list-heading"
      className="concrete-light relative overflow-hidden py-20 text-charcoal md:py-28"
    >
      <div aria-hidden="true" className="blueprint-dark absolute inset-0 opacity-50" />
      <div
        aria-hidden="true"
        className="absolute -right-10 top-10 font-display text-[clamp(10rem,24vw,22rem)] leading-none text-charcoal/[0.04]"
      >
        MENU
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-7 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionLabel index="06" dark>
              Full menu list
            </SectionLabel>
            <h2
              id="menu-list-heading"
              className="mt-5 font-display text-[clamp(3.2rem,7.5vw,6.8rem)] uppercase leading-[0.84] tracking-[0.01em] text-charcoal"
            >
              The whole menu,
              <br />
              <span className="text-burnt">at a glance.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pb-2">
            <p className="max-w-md text-sm leading-relaxed text-charcoal/70 md:text-base">
              Every item on the menu with its price and main ingredients, set
              out like a printed menu card. All {menuStats.items} items across{" "}
              {menuStats.categories} categories.
            </p>
            <a
              href="#menu"
              className="mt-4 inline-flex items-center gap-2 font-heading text-[0.64rem] font-bold uppercase tracking-[0.15em] text-charcoal underline decoration-burnt decoration-2 underline-offset-[6px] transition-colors hover:text-burnt"
            >
              <ArrowDownRight size={14} aria-hidden="true" />
              Browse items with photos
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start gap-4 border border-charcoal/15 bg-ivory/80 p-6 shadow-[0_24px_50px_-38px_rgba(32,35,38,0.75)] sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex items-start gap-4">
            <span
              aria-hidden="true"
              className="mt-0.5 flex h-12 w-12 shrink-0 items-center justify-center border border-burnt/40 bg-burnt/10 text-burnt"
            >
              <List size={22} strokeWidth={1.7} />
            </span>
            <div>
              <p className="font-heading text-[0.62rem] font-bold uppercase tracking-[0.22em] text-burnt">
                Printed-style menu card
              </p>
              <p className="mt-1.5 max-w-md text-sm leading-relaxed text-charcoal/70">
                {menuStats.items} items · {menuStats.categories} categories ·
                prices and ingredient guides. Open it when you want the full
                list.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="full-menu-list"
            className="btn-primary w-full shrink-0 sm:w-auto"
          >
            <span>{open ? "Hide full menu" : "View full menu"}</span>
            <ChevronDown
              size={16}
              strokeWidth={2.2}
              aria-hidden="true"
              className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
            />
          </button>
        </div>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id="full-menu-list"
              key="full-menu-list"
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: reduce ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8"
            >
              <div className="columns-1 gap-5 md:columns-2 xl:columns-3 [column-fill:balance]">
                {menuCategories.map((category) => (
                  <article
                    key={category.id}
                    className="tilt-soft mb-5 break-inside-avoid border border-charcoal/15 bg-ivory/85 p-5 shadow-[0_24px_50px_-38px_rgba(32,35,38,0.75)] backdrop-blur-sm"
                  >
                    <header className="flex items-center justify-between gap-3 border-b-2 border-charcoal/80 pb-2.5">
                      <h3 className="font-display text-[1.7rem] uppercase leading-none tracking-[0.02em] text-charcoal">
                        {category.name}
                      </h3>
                      <span className="inline-flex items-center gap-1.5 font-heading text-[0.55rem] font-bold uppercase tracking-[0.16em] text-charcoal/45">
                        <UtensilsCrossed size={11} aria-hidden="true" />
                        {category.items.length}
                      </span>
                    </header>

                    <ul className="mt-3 divide-y divide-dashed divide-charcoal/15">
                      {category.items.map((item) => (
                        <li key={item.id} className="py-3">
                          <div className="flex items-baseline gap-2">
                            <span className="flex min-w-0 items-baseline gap-1.5">
                              {item.veg && (
                                <span
                                  aria-label="Vegetarian"
                                  title="Vegetarian"
                                  className="inline-flex h-2.5 w-2.5 shrink-0 translate-y-[-1px] items-center justify-center border border-green-700"
                                >
                                  <span className="h-1 w-1 rounded-full bg-green-700" />
                                </span>
                              )}
                              <span className="font-heading text-[0.9rem] font-semibold leading-snug text-charcoal">
                                {item.name}
                              </span>
                              {(item.spicy || item.kidFriendly) && (
                                <span className="shrink-0 font-heading text-[0.5rem] font-bold uppercase tracking-[0.12em] text-burnt">
                                  {item.spicy ? "Spicy" : "Kid-friendly"}
                                </span>
                              )}
                            </span>
                            <span
                              aria-hidden="true"
                              className="mx-1 min-w-[1rem] flex-1 translate-y-[-3px] border-b border-dotted border-charcoal/35"
                            />
                            <span className="shrink-0 font-display text-[1.35rem] leading-none text-burnt">
                              {formatINR(item.price)}
                            </span>
                          </div>
                          <p className="mt-1.5 text-[0.72rem] leading-relaxed text-charcoal/60">
                            <span className="font-heading text-[0.55rem] font-bold uppercase tracking-[0.16em] text-charcoal/45">
                              Ingredients:{" "}
                            </span>
                            {item.ingredients}
                          </p>
                          {item.description && (
                            <p className="mt-1 text-[0.7rem] italic leading-relaxed text-charcoal/45">
                              {item.description}
                            </p>
                          )}
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>

              <div className="mt-4 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-4xl border-t border-charcoal/15 pt-5 text-[0.72rem] leading-relaxed text-charcoal/55">
                  Ingredient notes are a general guide built from each
                  item&apos;s name and the café&apos;s menu description. They
                  are not official recipes or allergen lists. Ask the café
                  before you order if you have an allergy. Prices in INR;
                  confirm current prices with the café.
                </p>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="btn-dark-outline shrink-0"
                >
                  <span>Hide full menu</span>
                  <ChevronDown
                    size={16}
                    strokeWidth={2.2}
                    aria-hidden="true"
                    className="rotate-180"
                  />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
