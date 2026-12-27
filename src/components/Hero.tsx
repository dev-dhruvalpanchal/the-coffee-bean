"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDownRight, ArrowUpRight, MapPin, Star } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { cafe } from "@/data/cafe";
import { siteImages } from "@/data/images";
import { menuStats } from "@/lib/menu";
import { Bean3D } from "./ui/Bean3D";

const CONTENT = [
  { line: "THE", serif: false },
  { line: "COFFEE", serif: false },
  { line: "BEAN", serif: false },
];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "24%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);
  const contentRotateX = useTransform(scrollYProgress, [0, 0.7], [0, 16]);
  const contentScale = useTransform(scrollYProgress, [0, 0.7], [1, 0.96]);

  const lineVariants = {
    hidden: { y: reduce ? "0%" : "118%" },
    show: {
      y: "0%",
      transition: { duration: reduce ? 0 : 0.95, ease: [0.16, 1, 0.3, 1] as const },
    },
  };
  const fadeVariants = {
    hidden: { opacity: reduce ? 1 : 0, y: reduce ? 0 : 22 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="grain relative isolate flex min-h-[100svh] items-center overflow-hidden bg-ink"
      aria-label="The Coffee Bean — café in Borivali West, Mumbai"
    >
      <motion.div
        aria-hidden="true"
        style={reduce ? undefined : { y: bgY }}
        className="absolute -bottom-16 -top-16 left-0 right-0 z-0"
      >
        <motion.div
          className="relative h-full w-full"
          animate={reduce ? undefined : { scale: [1.04, 1.12] }}
          transition={{
            duration: 26,
            ease: "linear",
            repeat: Infinity,
            repeatType: "mirror",
          }}
        >
          <Image
            src={siteImages.hero}
            alt="The Coffee Bean shopfront on IC Colony Road at night, with fairy lights and the round house sign"
            fill
            priority
            fetchPriority="high"
            sizes="100vw"
            quality={84}
            className="object-cover object-[68%_50%] sm:object-center"
          />
        </motion.div>
      </motion.div>

      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-ink/55"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-gradient-to-r from-ink via-ink/85 to-ink/25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-gradient-to-t from-ink via-transparent to-ink/70"
      />
      <div
        aria-hidden="true"
        className="blueprint absolute inset-0 z-[2] opacity-50"
      />

      <div
        aria-hidden="true"
        className="absolute bottom-0 right-[8%] top-0 z-[2] hidden w-px bg-ivory/10 xl:block"
      >
        <motion.span
          className="absolute left-0 top-[18%] h-36 w-px bg-burnt"
          animate={reduce ? undefined : { y: [0, 120, 0] }}
          transition={{ duration: 8, ease: "easeInOut", repeat: Infinity }}
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute right-6 top-1/2 z-[2] hidden -translate-y-1/2 font-heading text-[0.6rem] font-semibold uppercase tracking-[0.34em] text-ivory/35 [writing-mode:vertical-rl] xl:right-10 xl:block"
      >
        19.2471° N &nbsp;·&nbsp; 72.8486° E
      </div>

      {/* Floating 3D coffee beans on the right side. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-[3] hidden w-[36%] xl:block"
      >
        <Bean3D
          className="absolute right-[16%] top-[18%] h-40 w-32 opacity-90"
          duration={17}
        />
        <Bean3D
          className="absolute right-[48%] top-[55%] h-24 w-20 opacity-70"
          duration={23}
          delay={1.4}
        />
        <Bean3D
          className="absolute right-[10%] top-[68%] h-16 w-14 opacity-60"
          duration={20}
          delay={0.7}
        />
      </div>

      <motion.div
        style={
          reduce
            ? undefined
            : {
                y: contentY,
                opacity: contentOpacity,
                rotateX: contentRotateX,
                scale: contentScale,
                transformPerspective: 1200,
              }
        }
        className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-28 pt-28 sm:px-8 lg:px-12 lg:pb-24 lg:pt-32"
      >
        <motion.div
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
          }}
          className="max-w-5xl"
        >
          <motion.div
            variants={fadeVariants}
            className="mb-5 flex items-center gap-3 font-heading text-[0.66rem] font-bold uppercase tracking-[0.28em] text-burnt-light sm:text-xs"
          >
            <span className="h-px w-9 bg-burnt" aria-hidden="true" />
            <span>{cafe.locality}</span>
          </motion.div>

          <h1 className="font-display text-[clamp(4.8rem,16.5vw,11.5rem)] uppercase leading-[0.79] tracking-[0.01em] text-ivory">
            {CONTENT.map(({ line }) => (
              <span key={line} className="block overflow-hidden pb-[0.015em]">
                <motion.span variants={lineVariants} className="block">
                  {line}
                  {line === "BEAN" && (
                    <span className="text-burnt" aria-hidden="true">
                      .
                    </span>
                  )}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div variants={fadeVariants} className="mt-6 max-w-2xl sm:mt-7">
            <p className="font-heading text-[0.95rem] font-bold uppercase tracking-[0.13em] text-ivory sm:text-xl md:text-[1.35rem]">
              Late-night brews.{" "}
              <span className="text-burnt-light">Big flavour.</span>
            </p>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-ivory/70 sm:text-base">
              Espresso classics, slow brews, thick shakes and comfort plates on
              IC Colony Road. Open every day, 11 AM to midnight.
            </p>
          </motion.div>

          <motion.div
            variants={fadeVariants}
            className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a href="#menu" className="btn-primary w-full sm:w-auto">
              <span>Explore Menu</span>
              <ArrowDownRight size={17} strokeWidth={2.2} aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="btn-outline w-full sm:w-auto"
            >
              <MapPin size={16} strokeWidth={2} aria-hidden="true" />
              <span>Find Our Location</span>
              <ArrowUpRight
                size={15}
                strokeWidth={2.2}
                aria-hidden="true"
                className="text-burnt-light"
              />
            </a>
          </motion.div>

          <motion.div
            variants={fadeVariants}
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-ivory/15 pt-5 font-heading text-[0.64rem] font-semibold uppercase tracking-[0.16em] text-ivory/65 sm:text-[0.68rem]"
          >
            <span className="flex items-center gap-2">
              <Star
                size={14}
                className="fill-burnt text-burnt"
                aria-hidden="true"
              />
              5.0 on Google · {cafe.rating.count} reviews
            </span>
            <span className="hidden h-3 w-px bg-ivory/20 sm:block" aria-hidden="true" />
            <span>Open daily · {cafe.hours.display}</span>
            <span className="hidden h-3 w-px bg-ivory/20 sm:block" aria-hidden="true" />
            <span>
              {menuStats.items} items · {menuStats.categories} categories
            </span>
          </motion.div>
        </motion.div>
      </motion.div>

      <a
        href="#about"
        aria-label="Scroll to explore The Coffee Bean"
        className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-ivory/60 transition-colors hover:text-ivory sm:bottom-6"
      >
        <span className="text-[0.58rem] font-semibold uppercase tracking-[0.3em]">
          Scroll to explore
        </span>
        <span className="relative h-9 w-px overflow-hidden bg-ivory/20" aria-hidden="true">
          <motion.span
            className="absolute left-0 top-0 h-1/2 w-px bg-burnt"
            animate={reduce ? undefined : { y: ["-110%", "230%"] }}
            transition={{ duration: 1.8, ease: "easeInOut", repeat: Infinity }}
          />
        </span>
      </a>
    </section>
  );
}
