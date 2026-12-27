import { ArrowUpRight, Coffee, MapPin, Star } from "lucide-react";
import Image from "next/image";
import { cafe } from "@/data/cafe";
import { siteImages } from "@/data/images";
import { menuStats } from "@/lib/menu";
import { Reveal } from "./ui/Reveal";
import { SectionLabel } from "./ui/SectionLabel";
import { Tilt3D } from "./ui/Tilt3D";

const highlights = [
  "Espresso, pour-over and slow brews",
  "Ceremonial matcha, chai and hot chocolate",
  "Thick shakes and real fruit smoothies",
  "Burgers, bowls, garlic bread and nachos",
  "Desserts for a late-night sweet finish",
];

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="concrete-light relative overflow-hidden py-20 text-charcoal md:py-28"
    >
      <div
        aria-hidden="true"
        className="blueprint-dark absolute inset-0 opacity-60"
      />
      <div
        aria-hidden="true"
        className="absolute -left-24 top-16 font-display text-[clamp(10rem,28vw,24rem)] leading-none text-charcoal/[0.04]"
      >
        TCB
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Image collage */}
          <div className="lg:col-span-6 xl:col-span-6">
            <Reveal className="relative">
              <Tilt3D
                max={7}
                className="relative aspect-[4/5] w-[86%] overflow-hidden border-4 border-charcoal/10 shadow-[0_36px_70px_-36px_rgba(32,35,38,0.75)]"
              >
                <Image
                  src={siteImages.aboutInterior}
                  alt="Wooden tables and chairs inside The Coffee Bean, with a blue ceiling and a Mumbai skyline mural"
                  fill
                  sizes="(min-width: 1024px) 42vw, 86vw"
                  quality={82}
                  className="object-cover"
                />
                <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent" />
              </Tilt3D>

              <div className="absolute -bottom-8 right-0 w-[48%] overflow-hidden border-4 border-ivory shadow-[0_30px_60px_-30px_rgba(32,35,38,0.8)]">
                <div className="relative aspect-square">
                  <Image
                    src={siteImages.aboutSign}
                    alt="The Coffee Bean round sign with a garland of leaves and yellow fairy lights"
                    fill
                    sizes="(min-width: 1024px) 22vw, 42vw"
                    quality={82}
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="absolute -left-2 top-6 hidden w-28 rotate-[-5deg] border border-charcoal/15 bg-charcoal px-3 py-3 text-ivory shadow-[0_20px_40px_-20px_rgba(0,0,0,0.7)] sm:block lg:-left-4">
                <span className="block font-heading text-[0.5rem] font-bold uppercase tracking-[0.22em] text-burnt-light">
                  Est. spot
                </span>
                <span className="mt-1.5 block font-display text-2xl leading-none">
                  IC Colony
                </span>
                <span className="mt-1 block text-[0.62rem] text-ivory/60">
                  Borivali West
                </span>
              </div>
            </Reveal>
          </div>

          {/* Copy */}
          <div className="lg:col-span-6 lg:pt-2">
            <Reveal>
              <SectionLabel index="02" dark>
                About the café
              </SectionLabel>
              <h2
                id="about-heading"
                className="mt-5 font-display text-[clamp(3.2rem,7vw,6.6rem)] uppercase leading-[0.84] tracking-[0.01em] text-charcoal"
              >
                A neighbourhood
                <br />
                <span className="text-burnt">coffee stop.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="mt-6 max-w-xl font-editorial text-[1.35rem] italic leading-snug text-charcoal/80 sm:text-2xl">
                A small café on IC Colony Road with a big menu, warm lights and
                a kitchen that stays open until midnight.
              </p>
              <p className="mt-5 max-w-xl text-[0.95rem] leading-relaxed text-charcoal/70">
                The Coffee Bean sits at Shop No. 6, Rishabh Raj Astral. The
                front is lit with fairy lights at night. Inside, wooden tables
                sit under a blue ceiling and a Mumbai skyline mural. The menu
                runs from espresso classics to thick shakes, protein bowls and
                desserts.
              </p>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="mt-8 border-t border-charcoal/15 pt-6">
                <p className="font-heading text-[0.62rem] font-bold uppercase tracking-[0.22em] text-burnt">
                  On the menu
                </p>
                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {highlights.map((line) => (
                    <li
                      key={line}
                      className="flex items-start gap-2.5 text-[0.86rem] leading-snug text-charcoal/80"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[0.42rem] h-1.5 w-1.5 shrink-0 rotate-45 bg-burnt"
                      />
                      {line}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="mt-8 grid grid-cols-3 divide-x divide-charcoal/15 border-y border-charcoal/15">
                <div className="py-5 pr-3">
                  <ClockStat />
                  <p className="mt-2 text-[0.72rem] leading-snug text-charcoal/60">
                    Open daily
                  </p>
                </div>
                <div className="px-4 py-5">
                  <div className="flex items-center gap-1.5">
                    <span className="font-display text-4xl leading-none text-charcoal">
                      {cafe.rating.value.toFixed(1)}
                    </span>
                    <Star
                      size={16}
                      className="fill-burnt text-burnt"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-2 text-[0.72rem] leading-snug text-charcoal/60">
                    Google rating · {cafe.rating.count} reviews
                  </p>
                </div>
                <div className="py-5 pl-4">
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-4xl leading-none text-charcoal">
                      {menuStats.categories}
                    </span>
                    <Coffee size={16} className="text-burnt" aria-hidden="true" />
                  </div>
                  <p className="mt-2 text-[0.72rem] leading-snug text-charcoal/60">
                    Menu categories
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a href="#menu" className="btn-primary w-full sm:w-auto">
                  <span>Open the digital menu</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
                <a
                  href={cafe.links.directions}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-dark-outline w-full sm:w-auto"
                >
                  <MapPin size={15} aria-hidden="true" />
                  <span>Get directions</span>
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* The hidden stat block keeps the daily hours label semantic. */}
      <div className="relative z-10 mx-auto mt-2 max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <p className="mt-14 text-[0.68rem] text-charcoal/45">
          Numbers checked {cafe.rating.checked} from the café&apos;s public
          Google profile and ordering page.
        </p>
      </div>
    </section>
  );
}

function ClockStat() {
  return (
    <div className="flex items-baseline gap-1">
      <span className="font-display text-4xl leading-none text-charcoal">
        {cafe.hours.shortDisplay.replace(" – ", "–")}
      </span>
    </div>
  );
}
