import { ArrowUpRight, ExternalLink, Quote, Star } from "lucide-react";
import { cafe } from "@/data/cafe";
import { Reveal } from "./ui/Reveal";
import { SectionLabel } from "./ui/SectionLabel";

const reviews = [
  {
    name: "Swetha Mendon",
    stars: 5,
    text: "The first time I visited this coffee shop, it was with a friend at night. She wanted coffee, but I didn’t want any caffeine so late. Ashish kindly offered to make me some hot chocolate.",
    meta: "Google review",
  },
  {
    name: "Masoom Mirza",
    stars: 5,
    text: "Great place",
    meta: "Google review · Dinner",
  },
  {
    name: "SHRIHARI PANIKAR",
    stars: 5,
    text: "",
    meta: "Google review · Food 5, Service 5",
  },
];

function Stars({ count, size = 15 }: { count: number; size?: number }) {
  return (
    <span
      className="flex items-center gap-0.5"
      aria-label={`${count} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          size={size}
          className={
            index < count ? "fill-burnt text-burnt" : "text-charcoal/25"
          }
          aria-hidden="true"
        />
      ))}
    </span>
  );
}

export function Reviews() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="concrete-light relative overflow-hidden py-20 text-charcoal md:py-28"
    >
      <div
        aria-hidden="true"
        className="blueprint-dark absolute inset-0 opacity-50"
      />
      <div
        aria-hidden="true"
        className="absolute right-[-6rem] top-10 hidden font-display text-[22rem] leading-none text-charcoal/[0.04] lg:block"
      >
        5.0
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <SectionLabel index="08" dark>
              Google reviews
            </SectionLabel>
            <h2
              id="reviews-heading"
              className="mt-5 font-display text-[clamp(3.2rem,7.5vw,6.8rem)] uppercase leading-[0.84] tracking-[0.01em] text-charcoal"
            >
              Kind words
              <br />
              <span className="text-burnt">from guests.</span>
            </h2>
          </div>

          <div className="lg:col-span-6">
            <Reveal>
              <div className="flex flex-wrap items-center gap-5 border border-charcoal/15 bg-ivory/60 p-5 backdrop-blur-sm sm:gap-7 sm:p-6">
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-[4.5rem] leading-none text-charcoal sm:text-[5.5rem]">
                    {cafe.rating.value.toFixed(1)}
                  </span>
                  <span className="font-heading text-sm font-semibold text-charcoal/50">
                    / 5
                  </span>
                </div>
                <div>
                  <Stars count={5} size={18} />
                  <p className="mt-2 font-heading text-[0.7rem] font-bold uppercase tracking-[0.16em] text-charcoal/65">
                    {cafe.rating.count} reviews on {cafe.rating.source}
                  </p>
                  <p className="mt-1 text-[0.72rem] text-charcoal/50">
                    Checked {cafe.rating.checked}
                  </p>
                </div>
                <div className="flex w-full flex-wrap gap-2 border-t border-charcoal/10 pt-4 sm:w-auto sm:border-0 sm:pt-0">
                  <a
                    href={cafe.links.googleProfile}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-dark-outline !px-4 !py-2.5 !text-[0.6rem]"
                  >
                    <span>See on Google</span>
                    <ExternalLink size={13} aria-hidden="true" />
                  </a>
                  <a
                    href={cafe.links.googleWriteReview}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary !px-4 !py-2.5 !text-[0.6rem]"
                  >
                    <span>Write a review</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {reviews.map((review, index) => (
            <Reveal key={review.name} delay={index * 0.07}>
              <article className="flex h-full flex-col border border-charcoal/15 bg-ivory/70 p-6 shadow-[0_26px_50px_-40px_rgba(32,35,38,0.8)]">
                <div className="flex items-start justify-between gap-3">
                  <Quote
                    size={30}
                    className="fill-burnt/20 text-burnt"
                    aria-hidden="true"
                  />
                  <Stars count={review.stars} />
                </div>
                {review.text ? (
                  <p className="mt-4 flex-1 font-editorial text-[1.22rem] italic leading-snug text-charcoal/85">
                    “{review.text}”
                  </p>
                ) : (
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-charcoal/55">
                    This guest left a five-star rating with food and service
                    scores. No written comment was posted with it.
                  </p>
                )}
                <footer className="mt-6 border-t border-charcoal/15 pt-4">
                  <p className="font-heading text-[0.8rem] font-bold uppercase tracking-[0.1em] text-charcoal">
                    {review.name}
                  </p>
                  <p className="mt-1 font-heading text-[0.6rem] font-semibold uppercase tracking-[0.15em] text-charcoal/50">
                    {review.meta}
                  </p>
                </footer>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mt-5 max-w-3xl text-[0.72rem] leading-relaxed text-charcoal/50">
          Review text is quoted from the café&apos;s public Google Business
          Profile. The profile listed {cafe.rating.count} reviews when checked
          on {cafe.rating.checked}; only the reviews shown here had public text
          or ratings that could be read.
        </p>
      </div>
    </section>
  );
}
