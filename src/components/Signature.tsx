"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, RefreshCw } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { siteImages } from "@/data/images";
import {
  menuItemById,
  pairingSeeds,
  photoBackedPickIds,
} from "@/lib/menu";
import { getNextSeed, getSeedPair } from "@/lib/recommend";
import { cn, formatINR } from "@/lib/utils";
import { Reveal } from "./ui/Reveal";
import { SectionLabel } from "./ui/SectionLabel";
import { Tilt3D } from "./ui/Tilt3D";
import { useStore } from "./store/StoreProvider";

const TCB_SPECIALS = [
  "tcb-special--chicory-velvet",
  "tcb-special--mumbai-meri-jaan",
  "tcb-special--ocean-latte",
  "tcb-special--purani-jeans",
];

export function Signature() {
  const { openDish } = useStore();
  const reduce = useReducedMotion();
  const [seedId, setSeedId] = useState(pairingSeeds[0]);
  const pair = getSeedPair(seedId);

  const specials = TCB_SPECIALS.map((id) => menuItemById.get(id)).filter(
    (item): item is NonNullable<typeof item> => Boolean(item)
  );
  const picks = photoBackedPickIds
    .map((id) => menuItemById.get(id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const shuffle = () => {
    setSeedId((current) => getNextSeed(current, 1));
  };

  return (
    <section
      id="signature"
      aria-labelledby="signature-heading"
      className="grain relative overflow-hidden bg-charcoal py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="absolute -left-32 bottom-10 h-[28rem] w-[28rem] rounded-full bg-burnt/10 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-ink/60 to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-7 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionLabel index="03">House picks</SectionLabel>
            <h2
              id="signature-heading"
              className="mt-5 font-display text-[clamp(3.4rem,8vw,7.2rem)] uppercase leading-[0.84] tracking-[0.01em] text-ivory"
            >
              Signature
              <br />
              <span className="text-burnt">pours & plates.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pb-2">
            <p className="max-w-md text-sm leading-relaxed text-ivory/65 md:text-base">
              TCB Special drinks are the café&apos;s own named blends. Below
              them, a small pairing tool suggests one partner for one drink,
              using real items from the menu.
            </p>
            <p className="mt-3 text-[0.7rem] leading-relaxed text-ivory/40">
              Picks are chosen for this website. They are not sales or
              popularity data from the café.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: TCB Special + pairing */}
          <div className="lg:col-span-7">
            <Reveal>
              <div className="border border-concrete/25 bg-graphite/50 p-5 sm:p-7">
                <div className="flex items-center justify-between gap-4 border-b border-concrete/25 pb-4">
                  <div>
                    <p className="font-heading text-[0.62rem] font-bold uppercase tracking-[0.24em] text-burnt-light">
                      TCB Special
                    </p>
                    <h3 className="mt-1 font-display text-3xl uppercase leading-none text-ivory sm:text-4xl">
                      Four house blends
                    </h3>
                  </div>
                  <span className="hidden shrink-0 border border-burnt/50 px-2.5 py-1.5 font-heading text-[0.55rem] font-bold uppercase tracking-[0.16em] text-burnt-light sm:inline-block">
                    {specials.length} drinks
                  </span>
                </div>

                <ul className="divide-y divide-concrete/20">
                  {specials.map((item, index) => (
                    <li key={item.id} className="group">
                      <div className="flex items-center gap-4 py-4">
                        <span
                          aria-hidden="true"
                          className="hidden w-7 shrink-0 font-heading text-[0.62rem] font-bold tracking-[0.16em] text-concrete sm:block"
                        >
                          0{index + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() => openDish(item.id)}
                          className="min-w-0 flex-1 text-left"
                        >
                          <span className="block font-heading text-[1.05rem] font-semibold text-ivory transition-colors group-hover:text-burnt-light sm:text-xl">
                            {item.name}
                          </span>
                          <span className="mt-0.5 block text-[0.72rem] text-ivory/45">
                            Tap for details and pairings
                          </span>
                        </button>
                        <span className="shrink-0 font-display text-[1.8rem] leading-none text-burnt-light sm:text-[2.1rem]">
                          {formatINR(item.price)}
                        </span>
                        <span
                          aria-hidden="true"
                          className="flex h-9 w-9 shrink-0 items-center justify-center border border-concrete/40 text-ivory/50 transition-colors group-hover:border-burnt group-hover:text-burnt-light"
                        >
                          <ArrowUpRight size={15} />
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-6 border border-burnt/35 bg-gradient-to-br from-burnt/[0.12] via-charcoal to-charcoal p-5 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-heading text-[0.6rem] font-bold uppercase tracking-[0.24em] text-burnt-light">
                      Smart pairing
                    </p>
                    <h3 className="mt-1 font-display text-3xl uppercase leading-none text-ivory">
                      One drink, one partner
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={shuffle}
                    className="inline-flex h-10 shrink-0 items-center gap-2 border border-concrete/40 px-3 font-heading text-[0.58rem] font-bold uppercase tracking-[0.16em] text-ivory/75 transition-colors hover:border-burnt hover:text-burnt-light"
                  >
                    <RefreshCw size={14} aria-hidden="true" />
                    Shuffle
                  </button>
                </div>

                <div className="mt-5 min-h-[11rem]">
                  <AnimatePresence mode="wait" initial={false}>
                    {pair && (
                      <motion.div
                        key={`${pair.item.id}-${pair.partner.id}`}
                        initial={
                          reduce
                            ? false
                            :                           { opacity: 0, y: 14 }
                        }
                        animate={{ opacity: 1, y: 0 }}
                        exit={
                          reduce ? undefined : { opacity: 0, y: -10 }
                        }
                        transition={{
                          duration: reduce ? 0 : 0.32,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      >
                        <div className="grid items-stretch gap-3 sm:grid-cols-[1fr_auto_1fr]">
                          <PairCard
                            label="Drink"
                            name={pair.item.name}
                            price={pair.item.price}
                            image={pair.item.image}
                            onOpen={() => openDish(pair.item.id)}
                          />
                          <div className="flex items-center justify-center">
                            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-burnt/50 font-display text-xl text-burnt-light">
                              +
                            </span>
                          </div>
                          <PairCard
                            label="Pairs with"
                            name={pair.partner.name}
                            price={pair.partner.price}
                            image={pair.partner.image}
                            onOpen={() => openDish(pair.partner.id)}
                          />
                        </div>
                        <p className="mt-4 font-editorial text-[1.1rem] italic leading-snug text-ivory/70">
                          {pair.note}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {pair && (
                  <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                    <button
                      type="button"
                      onClick={() => openDish(pair.item.id)}
                      className="btn-primary w-full !py-3.5 sm:w-auto"
                    >
                      <span>View drink</span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => openDish(pair.partner.id)}
                      className="btn-outline w-full !py-3.5 sm:w-auto"
                    >
                      <span>View partner</span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            </Reveal>
          </div>

          {/* Right column: visual + photo-backed picks */}
          <div className="lg:col-span-5">
            <Reveal className="relative">
              <Tilt3D
                max={8}
                className="relative aspect-[4/5] overflow-hidden border border-concrete/30"
              >
                <Image
                  src={siteImages.signatureMural}
                  alt="Wall art of a steaming coffee cup at sunset beside the sea, with The Coffee Bean logo on the cup"
                  fill
                  sizes="(min-width: 1024px) 38vw, 100vw"
                  quality={84}
                  className="object-cover"
                />
                <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                  <div>
                    <p className="font-heading text-[0.55rem] font-bold uppercase tracking-[0.24em] text-burnt-light">
                      From the counter
                    </p>
                    <p className="mt-1 font-display text-3xl uppercase leading-none text-ivory">
                      The sunset mural
                    </p>
                  </div>
                  <span className="hidden border border-ivory/25 bg-charcoal/70 px-2.5 py-1.5 font-heading text-[0.52rem] font-bold uppercase tracking-[0.16em] text-ivory/75 backdrop-blur-sm sm:inline-block">
                    Photo: café
                  </span>
                </div>
              </Tilt3D>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="mt-5 grid grid-cols-2 gap-3">
                {picks.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => openDish(item.id)}
                    className="group flex items-center gap-3 border border-concrete/25 bg-graphite/50 p-2.5 text-left transition-colors hover:border-burnt/60"
                  >
                    <span className="relative h-14 w-14 shrink-0 overflow-hidden bg-graphite">
                      {item.image && (
                        <Image
                          src={item.image}
                          alt=""
                          fill
                          sizes="56px"
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                      )}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-heading text-[0.82rem] font-semibold leading-tight text-ivory group-hover:text-burnt-light">
                        {item.name}
                      </span>
                      <span className="mt-1 block font-display text-xl leading-none text-burnt-light">
                        {formatINR(item.price)}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
              <p className="mt-3 text-[0.7rem] text-ivory/40">
                Four house picks from the menu. Tap one for details,
                ingredients and pairings.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function PairCard({
  label,
  name,
  price,
  image,
  onOpen,
}: {
  label: string;
  name: string;
  price: number;
  image: string | null;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className={cn(
        "group flex items-center gap-3 border border-concrete/30 bg-charcoal/60 p-2.5 text-left transition-colors hover:border-burnt/60"
      )}
    >
      <span className="relative h-16 w-16 shrink-0 overflow-hidden bg-graphite">
        {image ? (
          <Image
            src={image}
            alt=""
            fill
            sizes="64px"
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <span
            aria-hidden="true"
            className="flex h-full w-full items-center justify-center bg-gradient-to-br from-copper/40 to-ink font-display text-2xl text-ivory/40"
          >
            TCB
          </span>
        )}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-heading text-[0.52rem] font-bold uppercase tracking-[0.2em] text-burnt-light">
          {label}
        </span>
        <span className="mt-1 block font-heading text-[0.9rem] font-semibold leading-tight text-ivory group-hover:text-burnt-light">
          {name}
        </span>
        <span className="mt-1 block font-display text-[1.4rem] leading-none text-ivory/80">
          {formatINR(price)}
        </span>
      </span>
    </button>
  );
}
