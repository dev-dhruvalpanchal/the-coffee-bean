"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Coffee, Play } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { siteImages } from "@/data/images";
import { SectionLabel } from "./ui/SectionLabel";
import { Tilt3D } from "./ui/Tilt3D";

type Clip = {
  src: string;
  poster: string;
  title: string;
  note: string;
  position?: string;
};

const WIDE_CLIP: Clip = {
  src: "/videos/coffee-pour.mp4",
  poster: siteImages.aboutCup,
  title: "A slow pour, straight into the cup.",
  note: "The pour",
};

const TILE_CLIPS: Clip[] = [
  {
    src: "/videos/latte-art.mp4",
    poster: siteImages.signatureMural,
    title: "Latte art, poured fresh",
    note: "From the bar",
  },
  {
    src: "/videos/beans-falling.mp4",
    poster: siteImages.signaturePour,
    title: "Beans in motion",
    note: "The bean",
  },
  {
    src: "/videos/beans-grinder.mp4",
    poster: siteImages.aboutSign,
    title: "Freshly ground",
    note: "The grind",
  },
  {
    src: "/videos/espresso-shot.mp4",
    poster: siteImages.signaturePour,
    title: "Espresso, pulled slow",
    note: "The shot",
    position: "center 30%",
  },
];

// Looping, silent background video. Pauses when off screen.
// With reduced motion, only the still photo shows.
function VideoLoop({
  clip,
  sizes,
  className,
}: {
  clip: Clip;
  sizes: string;
  className?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reduce) return;
    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.15 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [reduce]);

  return (
    <div className={`relative overflow-hidden bg-ink ${className ?? ""}`}>
      <Image
        src={clip.poster}
        alt=""
        aria-hidden="true"
        fill
        sizes={sizes}
        className="object-cover"
        style={{ objectPosition: clip.position ?? "center" }}
      />
      {!reduce && (
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: clip.position ?? "center" }}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
        >
          <source src={clip.src} type="video/mp4" />
        </video>
      )}
    </div>
  );
}

export function CafeFilm() {
  const reduce = useReducedMotion();

  return (
    <section
      id="film"
      aria-labelledby="film-heading"
      className="grain relative overflow-hidden bg-ink py-16 md:py-24"
    >
      <div aria-hidden="true" className="blueprint absolute inset-0 opacity-40" />
      <div
        aria-hidden="true"
        className="absolute -left-24 top-10 h-80 w-80 rounded-full bg-burnt/10 blur-[110px]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionLabel index="04">Café film</SectionLabel>
            <h2
              id="film-heading"
              className="mt-5 font-display text-[clamp(3rem,7vw,6.4rem)] uppercase leading-[0.84] tracking-[0.01em] text-ivory"
            >
              The craft,
              <br />
              <span className="text-burnt">in motion.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ivory/60 lg:pb-2">
            Silent loops of the craft: coffee poured into a cup, milk turned
            into latte art, beans tumbling and ground fresh, and espresso pulled
            slow. Pause and watch for a moment.
          </p>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: reduce ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <Tilt3D
            max={6}
            className="group relative mt-10 overflow-hidden border border-concrete/30 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.9)]"
          >
            <VideoLoop
              clip={WIDE_CLIP}
              sizes="(min-width: 1440px) 1344px, 100vw"
              className="aspect-[16/10] w-full sm:aspect-[16/7]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent"
            />
            {/* Frosted glass caption, lifted forward in 3D. */}
            <div className="pointer-events-none absolute inset-x-3 bottom-3 flex flex-col gap-2 border border-ivory/10 bg-ink/35 p-4 backdrop-blur-md [transform:translateZ(46px)] sm:inset-x-6 sm:bottom-6 sm:flex-row sm:items-end sm:justify-between sm:p-6">
              <div>
                <p className="inline-flex items-center gap-2 font-heading text-[0.6rem] font-bold uppercase tracking-[0.22em] text-burnt-light">
                  <Play size={12} className="fill-burnt-light" aria-hidden="true" />
                  {WIDE_CLIP.note}
                </p>
                <p className="mt-2 max-w-xl font-display text-[clamp(1.7rem,3.6vw,3.2rem)] uppercase leading-none text-ivory">
                  {WIDE_CLIP.title}
                </p>
              </div>
              <Coffee size={22} className="hidden shrink-0 text-burnt-light sm:block" aria-hidden="true" />
            </div>
          </Tilt3D>
        </motion.div>

        <div className="mt-3 grid grid-cols-2 gap-2.5 sm:mt-4 sm:gap-4 lg:grid-cols-4">
          {TILE_CLIPS.map((clip, index) => (
            <motion.div
              key={clip.src}
              initial={reduce ? false : { opacity: 0, y: 22, rotateX: reduce ? 0 : 8 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: reduce ? 0 : 0.6,
                delay: reduce ? 0 : index * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={reduce ? undefined : { transformPerspective: 900 }}
              className="tilt-soft relative overflow-hidden border border-concrete/25 shadow-[0_30px_60px_-38px_rgba(0,0,0,0.9)]"
            >
              <VideoLoop
                clip={clip}
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="aspect-[4/5] w-full"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 p-3 sm:p-4">
                <div className="border border-ivory/10 bg-ink/30 px-3 py-2.5 backdrop-blur-md">
                  <p className="font-heading text-[0.54rem] font-bold uppercase tracking-[0.22em] text-burnt-light">
                    {clip.note}
                  </p>
                  <p className="mt-1.5 font-heading text-[0.78rem] font-semibold uppercase leading-snug tracking-[0.05em] text-ivory sm:text-sm">
                    {clip.title}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="mt-6 text-[0.68rem] leading-relaxed text-ivory/40">
          Background videos are free-license stock clips from Pexels. They show
          the craft of coffee, not The Coffee Bean&apos;s own bar.
        </p>
      </div>
    </section>
  );
}
