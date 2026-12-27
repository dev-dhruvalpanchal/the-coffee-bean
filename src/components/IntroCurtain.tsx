"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

// Short opening film. It shows at the start of each page load, then slides away.
// With reduced motion, it does not show at all.
const CLIPS = ["/videos/coffee-pour.mp4", "/videos/latte-art.mp4"];
const CLIP_MS = 1300;
const TOTAL_MS = 3200;
const EASE_OUT = [0.22, 1, 0.36, 1] as const;
const EASE_SLIDE = [0.76, 0, 0.24, 1] as const;

export function IntroCurtain() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [clipIndex, setClipIndex] = useState(0);

  // Start the intro after mount, and never with reduced motion.
  useEffect(() => {
    if (reduce) return;
    const startTimer = window.setTimeout(() => setOpen(true), 0);
    return () => window.clearTimeout(startTimer);
  }, [reduce]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const clipTimer = window.setInterval(() => {
      setClipIndex((index) => (index + 1) % CLIPS.length);
    }, CLIP_MS);
    const closeTimer = window.setTimeout(() => setOpen(false), TOTAL_MS);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.clearInterval(clipTimer);
      window.clearTimeout(closeTimer);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && !reduce && (
        <motion.div
          key="intro"
          aria-label="Opening film of The Coffee Bean"
          className="fixed inset-0 z-[300] overflow-hidden bg-ink"
          initial={{ opacity: 1 }}
          exit={{ y: "-100%", transition: { duration: 0.9, ease: EASE_SLIDE } }}
        >
          {CLIPS.map((src, index) => (
            <motion.video
              key={src}
              className="absolute inset-0 h-full w-full scale-105 object-cover blur-[2px]"
              animate={{ opacity: index === clipIndex ? 1 : 0 }}
              transition={{ duration: 0.65, ease: "easeInOut" }}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              aria-hidden="true"
              tabIndex={-1}
            >
              <source src={src} type="video/mp4" />
            </motion.video>
          ))}

          {/* Soft translucent layers: a light blur, a dark wash and a glass card. */}
          <div aria-hidden="true" className="absolute inset-0 bg-ink/45 backdrop-blur-[3px]" />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/25 to-ink/90"
          />
          <div aria-hidden="true" className="blueprint absolute inset-0 opacity-40" />

          <div className="relative z-10 flex h-full flex-col items-center justify-center px-5">
            <motion.div
              initial={{ opacity: 0, y: 26, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.08, ease: EASE_OUT }}
              className="w-full max-w-md border border-ivory/15 bg-ink/30 px-7 py-9 text-center shadow-[0_50px_90px_-40px_rgba(0,0,0,0.9)] backdrop-blur-2xl sm:px-10 sm:py-11"
            >
              <p className="font-heading text-[0.6rem] font-bold uppercase tracking-[0.3em] text-burnt-light">
                Borivali West · Mumbai
              </p>
              <p className="mt-5 font-display text-[clamp(2.8rem,9vw,4.2rem)] uppercase leading-[0.86] tracking-[0.02em] text-ivory">
                The Coffee
                <br />
                <span className="text-burnt">Bean.</span>
              </p>
              <p className="mt-5 font-editorial text-lg italic leading-snug text-ivory/75">
                Coffee, poured slow. Open till midnight.
              </p>
              <div
                className="mt-7 h-px w-full overflow-hidden bg-ivory/15"
                aria-hidden="true"
              >
                <motion.span
                  className="block h-full w-full origin-left bg-burnt"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: TOTAL_MS / 1000 - 0.2, ease: "easeInOut" }}
                />
              </div>
            </motion.div>
          </div>

          <button
            type="button"
            onClick={() => setOpen(false)}
            className="absolute bottom-7 left-1/2 z-20 inline-flex -translate-x-1/2 items-center gap-2 border border-ivory/25 bg-ink/35 px-5 py-2.5 font-heading text-[0.6rem] font-bold uppercase tracking-[0.2em] text-ivory/85 backdrop-blur-md transition-colors hover:border-burnt hover:text-burnt-light sm:bottom-9"
          >
            <span>Skip intro</span>
            <ArrowRight size={13} aria-hidden="true" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
