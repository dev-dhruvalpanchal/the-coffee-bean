"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Phone,
  Search,
  SearchX,
  SlidersHorizontal,
  X,
} from "lucide-react";
import {
  useDeferredValue,
  useMemo,
  useState,
  type ChangeEvent,
} from "react";
import { cafe } from "@/data/cafe";
import {
  categoryById,
  menuCategories,
  menuStats,
  searchIndex,
} from "@/lib/menu";
import { cn, normalizeText } from "@/lib/utils";
import { DishCard } from "./DishCard";
import { SectionLabel } from "./ui/SectionLabel";
import { useStore } from "./store/StoreProvider";

// Show one small page of cards at a time, grouped by category section.
const ITEMS_PER_PAGE = 9;
const DEFAULT_CATEGORY =
  menuCategories.find((item) => item.id === "classics-hot-coffee")?.id ??
  menuCategories[0]?.id ??
  "all";

const searchTextById = new Map(
  searchIndex.map(({ item, haystack }) => [item.id, haystack])
);

type DietFilter = "all" | "spicy" | "kid-friendly" | "not-vegan";
type SortOption = "default" | "price-asc" | "price-desc" | "name";

const DIET_FILTERS: { id: DietFilter; label: string }[] = [
  { id: "all", label: "All diets" },
  { id: "spicy", label: "Spicy" },
  { id: "kid-friendly", label: "Kid-friendly" },
  { id: "not-vegan", label: "Not vegan" },
];

const SORT_OPTIONS: { id: SortOption; label: string }[] = [
  { id: "default", label: "Listed order" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
  { id: "name", label: "Name: A to Z" },
];

const SORT_LABELS: Record<SortOption, string> = {
  default: "Listed order",
  "price-asc": "Price: low to high",
  "price-desc": "Price: high to low",
  name: "Name: A to Z",
};

export function MenuSection() {
  const { openDish } = useStore();
  const reduce = useReducedMotion();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(DEFAULT_CATEGORY);
  const [diet, setDiet] = useState<DietFilter>("all");
  const [sort, setSort] = useState<SortOption>("default");
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const [searchFocused, setSearchFocused] = useState(false);
  const deferredQuery = useDeferredValue(query);

  const results = useMemo(() => {
    const q = normalizeText(deferredQuery);
    let items = searchIndex
      .map(({ item }) => item)
      .filter((item) => {
        if (category !== "all" && item.categoryId !== category) return false;
        if (diet === "spicy" && !item.spicy) return false;
        if (diet === "kid-friendly" && !item.kidFriendly) return false;
        if (diet === "not-vegan" && !item.notVegan) return false;
        if (q && !(searchTextById.get(item.id) ?? "").includes(q)) return false;
        return true;
      });

    if (sort === "price-asc") {
      items = [...items].sort(
        (a, b) => a.price - b.price || a.name.localeCompare(b.name)
      );
    } else if (sort === "price-desc") {
      items = [...items].sort(
        (a, b) => b.price - a.price || a.name.localeCompare(b.name)
      );
    } else if (sort === "name") {
      items = [...items].sort((a, b) => a.name.localeCompare(b.name));
    }

    return items;
  }, [category, diet, sort, deferredQuery]);

  // Reset the visible page when the search or filter inputs change.
  const filterKey = `${category}|${diet}|${sort}|${deferredQuery}`;
  const [previousFilterKey, setPreviousFilterKey] = useState(filterKey);
  if (previousFilterKey !== filterKey) {
    setPreviousFilterKey(filterKey);
    setVisibleCount(ITEMS_PER_PAGE);
  }

  const visible = results.slice(0, visibleCount);
  const hasMore = visible.length < results.length;
  const activeCategoryName =
    category === "all" ? "All items" : categoryById.get(category)?.name ?? "All items";
  const isSearching = searchFocused || query.length > 0;

  const onSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setQuery(value);
    if (value.trim()) setCategory("all");
  };

  const clearSearch = () => {
    setQuery("");
  };

  const resetAll = () => {
    setQuery("");
    setCategory(DEFAULT_CATEGORY);
    setDiet("all");
    setSort("default");
  };

  const activeCategoryIndex = menuCategories.findIndex(
    (item) => item.id === category
  );

  const goToSection = (step: 1 | -1) => {
    const total = menuCategories.length;
    const next =
      activeCategoryIndex === -1
        ? step === 1
          ? 0
          : total - 1
        : (activeCategoryIndex + step + total) % total;
    setQuery("");
    setDiet("all");
    setCategory(menuCategories[next].id);
  };

  const sectionPosition =
    category === "all"
      ? "All sections"
      : `Section ${activeCategoryIndex + 1} of ${menuCategories.length}`;

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="grain relative overflow-hidden bg-graphite py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="blueprint absolute inset-0 opacity-40"
      />
      <div
        aria-hidden="true"
        className="absolute -right-32 top-24 h-96 w-96 rounded-full bg-copper/10 blur-[110px]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-7 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionLabel index="05">Digital menu</SectionLabel>
            <h2
              id="menu-heading"
              className="mt-5 font-display text-[clamp(3.6rem,8vw,7.4rem)] uppercase leading-[0.84] tracking-[0.01em] text-ivory"
            >
              Find your
              <br />
              <span className="text-burnt">next favourite.</span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pb-2">
            <p className="max-w-md text-sm leading-relaxed text-ivory/65 md:text-base">
              The menu is split into {menuStats.categories} small sections. Open
              one section at a time, search all {menuStats.items} items or sort
              by price. Tap an item for details, ingredients and pairings.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 font-heading text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-ivory/55">
              <span className="text-burnt-light">{menuStats.items} items</span>
              <span className="h-3 w-px bg-ivory/20" aria-hidden="true" />
              <span>{menuStats.categories} categories</span>
              <span className="h-3 w-px bg-ivory/20" aria-hidden="true" />
              <span>Prices in INR</span>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
              <a
                href="#menu-list"
                className="inline-flex items-center gap-2 font-heading text-[0.64rem] font-bold uppercase tracking-[0.15em] text-ivory underline decoration-burnt decoration-2 underline-offset-[6px] transition-colors hover:text-burnt-light"
              >
                View the full menu list
              </a>
              <a
                href={cafe.links.zomatoOrder}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-heading text-[0.64rem] font-bold uppercase tracking-[0.15em] text-ivory underline decoration-burnt decoration-2 underline-offset-[6px] transition-colors hover:text-burnt-light"
              >
                Menu source: {cafe.menuSource.label}
                <ExternalLink size={13} aria-hidden="true" />
              </a>
            </div>
            <p className="mt-2 text-[0.7rem] text-ivory/40">
              Checked {cafe.menuSource.checked}. Confirm current price and
              availability with the café.
            </p>
          </div>
        </div>

        {/* Sticky category rail */}
        <div className="sticky top-16 z-30 -mx-5 mt-9 border-y border-concrete/30 bg-charcoal/95 px-5 py-3 backdrop-blur-md sm:-mx-8 sm:px-8 lg:top-20 lg:-mx-12 lg:px-12">
          <nav aria-label="Menu categories">
            <div className="no-scrollbar flex gap-2 overflow-x-auto pb-0.5">
              <button
                type="button"
                aria-pressed={category === "all"}
                onClick={() => setCategory("all")}
                className={cn(
                  "shrink-0 whitespace-nowrap border px-3.5 py-2 font-heading text-[0.64rem] font-bold uppercase tracking-[0.13em] transition-colors duration-300",
                  category === "all"
                    ? "border-burnt bg-burnt text-charcoal"
                    : "border-concrete/35 bg-charcoal/40 text-ivory/65 hover:border-burnt/60 hover:text-ivory"
                )}
              >
                All sections
                <span
                  className={cn(
                    "ml-1.5 text-[0.58rem]",
                    category === "all" ? "text-charcoal/65" : "text-concrete"
                  )}
                >
                  {menuStats.items}
                </span>
              </button>
              {menuCategories.map((itemCategory) => {
                const active = category === itemCategory.id;
                return (
                  <button
                    key={itemCategory.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCategory(itemCategory.id)}
                    className={cn(
                      "shrink-0 whitespace-nowrap border px-3.5 py-2 font-heading text-[0.64rem] font-bold uppercase tracking-[0.13em] transition-colors duration-300",
                      active
                        ? "border-burnt bg-burnt text-charcoal"
                        : "border-concrete/35 bg-charcoal/40 text-ivory/65 hover:border-burnt/60 hover:text-ivory"
                    )}
                  >
                    {itemCategory.name}
                    <span
                      className={cn(
                        "ml-1.5 text-[0.58rem]",
                        active ? "text-charcoal/65" : "text-concrete"
                      )}
                    >
                      {itemCategory.items.length}
                    </span>
                  </button>
                );
              })}
            </div>
          </nav>
        </div>

        {/* Search and filters */}
        <div className="mt-6 border border-concrete/25 bg-charcoal/55 p-4 backdrop-blur-sm sm:p-5">
          <label className="relative block">
            <span className="sr-only">Search the menu</span>
            <motion.span
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 transition-colors duration-300",
                isSearching ? "text-burnt-light" : "text-ivory/45"
              )}
              animate={
                reduce
                  ? undefined
                  : isSearching
                    ? { rotate: [0, -9, 9, 0], scale: 1.08 }
                    : { rotate: 0, scale: 1 }
              }
              transition={{ duration: 0.42, ease: "easeInOut" }}
            >
              <Search size={19} strokeWidth={2} />
            </motion.span>
            <input
              type="search"
              inputMode="search"
              autoComplete="off"
              spellCheck={false}
              value={query}
              onChange={onSearchChange}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
              onKeyDown={(event) => {
                if (event.key === "Escape") clearSearch();
              }}
              placeholder={`Search ${menuStats.items} dishes, drinks or categories…`}
              aria-label="Search the menu by dish, drink, category or description"
              className="no-native-cancel h-12 w-full border border-concrete/35 bg-ink/35 pl-12 pr-12 font-heading text-sm text-ivory placeholder:text-ivory/35 transition-colors duration-300 focus:border-burnt focus:bg-ink/55 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={clearSearch}
                aria-label="Clear menu search"
                className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center text-ivory/55 transition-colors hover:text-burnt-light"
              >
                <X size={17} aria-hidden="true" />
              </button>
            )}
          </label>

          <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 inline-flex items-center gap-1.5 font-heading text-[0.6rem] font-bold uppercase tracking-[0.18em] text-ivory/45">
                <SlidersHorizontal size={13} aria-hidden="true" />
                Filter
              </span>
              {DIET_FILTERS.map((option) => {
                const active = diet === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setDiet(option.id)}
                    className={cn(
                      "border px-3 py-1.5 font-heading text-[0.6rem] font-bold uppercase tracking-[0.12em] transition-colors duration-300",
                      active
                        ? "border-burnt text-burnt-light"
                        : "border-concrete/30 text-ivory/55 hover:border-ivory/60 hover:text-ivory"
                    )}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <label
                htmlFor="menu-sort"
                className="font-heading text-[0.6rem] font-bold uppercase tracking-[0.18em] text-ivory/45"
              >
                Sort
              </label>
              <div className="relative">
                <select
                  id="menu-sort"
                  value={sort}
                  onChange={(event) =>
                    setSort(event.target.value as SortOption)
                  }
                  className="h-9 appearance-none border border-concrete/35 bg-ink/40 pl-3 pr-9 font-heading text-[0.68rem] font-semibold uppercase tracking-[0.08em] text-ivory focus:border-burnt focus:outline-none"
                >
                  {SORT_OPTIONS.map((option) => (
                    <option
                      key={option.id}
                      value={option.id}
                      className="bg-charcoal text-ivory"
                    >
                      {option.label}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={14}
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-burnt-light"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Results summary */}
        <div className="mt-7 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-heading text-[0.62rem] font-bold uppercase tracking-[0.22em] text-burnt-light">
              {activeCategoryName}
            </p>
            <p className="mt-1 font-heading text-lg font-semibold text-ivory sm:text-xl">
              {results.length}{" "}
              {results.length === 1 ? "item" : "items"}
              {deferredQuery.trim() && (
                <span className="text-ivory/55">
                  {" "}
                  for “{deferredQuery.trim()}”
                </span>
              )}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:items-end">
            <p className="font-heading text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-ivory/45">
              {sectionPosition} · Showing {visible.length} of {results.length} ·{" "}
              {SORT_LABELS[sort]}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => goToSection(-1)}
                aria-label="Previous menu section"
                className="flex h-10 w-10 items-center justify-center border border-concrete/35 text-ivory/75 transition-colors hover:border-burnt hover:text-burnt-light"
              >
                <ChevronLeft size={17} aria-hidden="true" />
              </button>
              <span className="min-w-[8.5rem] text-center font-heading text-[0.62rem] font-bold uppercase tracking-[0.16em] text-ivory/70">
                {sectionPosition}
              </span>
              <button
                type="button"
                onClick={() => goToSection(1)}
                aria-label="Next menu section"
                className="flex h-10 w-10 items-center justify-center border border-concrete/35 text-ivory/75 transition-colors hover:border-burnt hover:text-burnt-light"
              >
                <ChevronRight size={17} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Grid / empty state */}
        {visible.length > 0 ? (
          <motion.div
            layout
            className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-3"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {visible.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={
                    reduce ? false : { opacity: 0, y: 18, scale: 0.98 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduce ? undefined : { opacity: 0, scale: 0.97 }}
                  transition={{
                    duration: reduce ? 0 : 0.34,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="h-full"
                >
                  <DishCard item={item} onOpen={openDish} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0 : 0.4 }}
            className="mt-7 flex flex-col items-center border border-dashed border-concrete/40 bg-charcoal/45 px-5 py-14 text-center sm:py-16"
          >
            <span
              className="flex h-16 w-16 items-center justify-center rounded-full border border-burnt/40 bg-burnt/10 text-burnt-light"
              aria-hidden="true"
            >
              <SearchX size={28} strokeWidth={1.6} />
            </span>
            <p className="mt-5 font-heading text-[0.62rem] font-bold uppercase tracking-[0.24em] text-burnt-light">
              No results found
            </p>
            <h3 className="mt-2 font-display text-4xl uppercase leading-none text-ivory sm:text-5xl">
              No match on the menu.
            </h3>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-ivory/60">
              Try a shorter search, another category or clear the filters. The
              full menu has {menuStats.items} items across {menuStats.categories}{" "}
              categories.
            </p>
            <div className="mt-6 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
              <button
                type="button"
                onClick={resetAll}
                className="btn-primary w-full sm:w-auto"
              >
                <span>Reset search &amp; filters</span>
              </button>
              <a
                href={`tel:${cafe.phoneHref}`}
                className="btn-outline w-full sm:w-auto"
              >
                <Phone size={15} aria-hidden="true" />
                <span>Call the café</span>
              </a>
            </div>
          </motion.div>
        )}

        {hasMore && (
          <div className="mt-9 flex flex-col items-center gap-3">
            <button
              type="button"
              onClick={() => setVisibleCount((current) => current + ITEMS_PER_PAGE)}
              className="btn-outline w-full sm:w-auto"
            >
              <span>Show more items</span>
              <span className="text-burnt-light">
                +{Math.min(ITEMS_PER_PAGE, results.length - visible.length)}
              </span>
            </button>
            <p className="text-[0.7rem] text-ivory/40">
              Showing {visible.length} of {results.length} matching items.
            </p>
          </div>
        )}

        <p className="mt-10 border-t border-concrete/25 pt-5 text-xs leading-relaxed text-ivory/45">
          Items marked &ldquo;Veg&rdquo;, &ldquo;Spicy&rdquo;,
          &ldquo;Kid-friendly&rdquo; or &ldquo;Not vegan&rdquo; follow the tags
          on the café&apos;s Zomato listing. No bestseller or popularity claims
          are shown because the café&apos;s public listing does not provide
          them. Please ask the café about ingredients and allergens. For the
          full menu as a list, use the{" "}
          <a
            href="#menu-list"
            className="text-ivory underline decoration-burnt decoration-2 underline-offset-4 hover:text-burnt-light"
          >
            View full menu button
          </a>
          .
        </p>
      </div>
    </section>
  );
}
