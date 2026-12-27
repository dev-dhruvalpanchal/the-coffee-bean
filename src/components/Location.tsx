"use client";

import {
  Clock,
  ExternalLink,
  MapPin,
  Navigation,
  Phone,
} from "lucide-react";
import { useEffect, useState } from "react";
import { cafe } from "@/data/cafe";
import { getOpenStatus, type OpenStatus } from "@/lib/hours";
import { cn } from "@/lib/utils";
import { Reveal } from "./ui/Reveal";
import { SectionLabel } from "./ui/SectionLabel";

export function Location() {
  const [status, setStatus] = useState<OpenStatus | null>(null);

  useEffect(() => {
    const update = () => setStatus(getOpenStatus());
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const todayIndex = status?.dayIndex ?? -1;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden bg-ivory py-20 text-charcoal md:py-28"
    >
      <div
        aria-hidden="true"
        className="blueprint-dark absolute inset-0 opacity-50"
      />
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionLabel index="09" dark>
              Find us
            </SectionLabel>
            <h2
              id="contact-heading"
              className="mt-5 font-display text-[clamp(3.2rem,7.5vw,6.4rem)] uppercase leading-[0.84] tracking-[0.01em] text-charcoal"
            >
              Come by
              <br />
              <span className="text-burnt">IC Colony Road.</span>
            </h2>

            <Reveal>
              <div className="mt-7 flex flex-wrap items-center gap-2.5">
                <span
                  className={cn(
                    "inline-flex items-center gap-2 border px-3 py-2 font-heading text-[0.62rem] font-bold uppercase tracking-[0.15em]",
                    status === null
                      ? "border-charcoal/20 text-charcoal/50"
                      : status.isOpen
                        ? "border-green-700/40 bg-green-700/10 text-green-800"
                        : "border-burnt/50 bg-burnt/10 text-burnt"
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "h-2 w-2 rounded-full",
                      status === null
                        ? "bg-charcoal/30"
                        : status.isOpen
                          ? "bg-green-700"
                          : "bg-burnt"
                    )}
                  />
                  {status === null ? "Checking hours…" : status.label}
                </span>
                <span className="font-heading text-[0.64rem] font-semibold uppercase tracking-[0.14em] text-charcoal/55">
                  {status === null
                    ? cafe.hours.display
                    : `${status.detail} · ${status.timeLabel}`}
                </span>
              </div>
            </Reveal>

            <div className="mt-8 grid gap-5">
              <a
                href={cafe.links.directions}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-4 border-b border-charcoal/15 pb-5"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-charcoal/15 bg-charcoal text-burnt-light">
                  <MapPin size={18} aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-heading text-[0.58rem] font-bold uppercase tracking-[0.2em] text-charcoal/50">
                    Address
                  </span>
                  <span className="mt-1 block text-[0.95rem] leading-relaxed text-charcoal/85 group-hover:text-burnt">
                    {cafe.address.line1}, {cafe.address.line2}, {cafe.address.city},{" "}
                    {cafe.address.state} {cafe.address.postalCode}
                  </span>
                  <span className="mt-1.5 block font-heading text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-charcoal/45">
                    Plus code: {cafe.plusCode}
                  </span>
                </span>
              </a>

              <a
                href={`tel:${cafe.phoneHref}`}
                className="group flex items-start gap-4 border-b border-charcoal/15 pb-5"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-charcoal/15 bg-charcoal text-burnt-light">
                  <Phone size={18} aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-heading text-[0.58rem] font-bold uppercase tracking-[0.2em] text-charcoal/50">
                    Phone
                  </span>
                  <span className="mt-1 block font-heading text-lg font-semibold text-charcoal group-hover:text-burnt">
                    {cafe.phoneDisplay}
                  </span>
                  <span className="mt-1 block text-[0.72rem] text-charcoal/50">
                    Listed on the café&apos;s Google profile.
                  </span>
                </span>
              </a>

              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-charcoal/15 bg-charcoal text-burnt-light">
                  <Clock size={18} aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-heading text-[0.58rem] font-bold uppercase tracking-[0.2em] text-charcoal/50">
                    Hours
                  </p>
                  <ul className="mt-2 divide-y divide-charcoal/10 border-y border-charcoal/10">
                    {cafe.hours.days.map((day, index) => {
                      const isToday = index === todayIndex;
                      return (
                        <li
                          key={day}
                          className={cn(
                            "flex items-center justify-between gap-4 py-1.5 text-[0.82rem]",
                            isToday
                              ? "font-semibold text-charcoal"
                              : "text-charcoal/65"
                          )}
                        >
                          <span className="flex items-center gap-2">
                            {day}
                            {isToday && (
                              <span className="font-heading text-[0.5rem] font-bold uppercase tracking-[0.16em] text-burnt">
                                Today
                              </span>
                            )}
                          </span>
                          <span>{cafe.hours.display}</span>
                        </li>
                      );
                    })}
                  </ul>
                  <p className="mt-2 text-[0.7rem] text-charcoal/45">
                    Hours from the café&apos;s Google profile. Confirm on
                    holidays.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
              <a
                href={cafe.links.directions}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full !py-3.5 sm:w-auto"
              >
                <Navigation size={15} aria-hidden="true" />
                <span>Get directions</span>
              </a>
              <a
                href={`tel:${cafe.phoneHref}`}
                className="btn-dark-outline w-full !py-3.5 sm:w-auto"
              >
                <Phone size={15} aria-hidden="true" />
                <span>Call the café</span>
              </a>
              <a
                href={cafe.links.googleProfile}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-dark-outline w-full !py-3.5 sm:w-auto"
              >
                <span>Google profile</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            </div>
          </div>

          <Reveal className="lg:col-span-7" delay={0.08}>
            <div className="relative h-[380px] overflow-hidden border-4 border-charcoal/10 bg-charcoal shadow-[0_36px_70px_-40px_rgba(32,35,38,0.8)] sm:h-[480px] lg:h-full lg:min-h-[540px]">
              <iframe
                title="Map of The Coffee Bean, IC Colony Road No. 3, Borivali West, Mumbai"
                src={cafe.links.mapEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0 grayscale-[0.25] contrast-[1.05]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 bg-gradient-to-t from-ink/90 to-transparent p-4 pt-14">
                <div>
                  <p className="font-heading text-[0.55rem] font-bold uppercase tracking-[0.22em] text-burnt-light">
                    The Coffee Bean
                  </p>
                  <p className="mt-1 font-display text-2xl uppercase leading-none text-ivory">
                    Borivali West · 400103
                  </p>
                </div>
                <span className="border border-ivory/25 bg-charcoal/70 px-2.5 py-1.5 font-heading text-[0.52rem] font-bold uppercase tracking-[0.16em] text-ivory/80 backdrop-blur-sm">
                  Google Maps
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
