"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useId } from "react";

type Bean3DProps = {
  className?: string;
  /** Seconds for one full spin. */
  duration?: number;
  delay?: number;
};

// Floating coffee bean that turns in 3D space.
// With reduced motion, it stays as a still bean.
export function Bean3D({ className, duration = 18, delay = 0 }: Bean3DProps) {
  const reduce = useReducedMotion();
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const body = `body-${id}`;
  const shine = `shine-${id}`;

  return (
    <div
      aria-hidden="true"
      className={className}
      style={{ perspective: 700, transform: "rotateX(10deg) rotateZ(-14deg)" }}
    >
      <motion.div
        className="h-full w-full"
        style={{ transformStyle: "preserve-3d" }}
        animate={reduce ? undefined : { y: [0, -10, 0] }}
        transition={{
          duration: Math.max(duration * 0.42, 3),
          repeat: Infinity,
          ease: "easeInOut",
          delay,
        }}
      >
        <motion.div
          className="h-full w-full"
          style={{ transformStyle: "preserve-3d" }}
          animate={reduce ? undefined : { rotateY: [0, 360] }}
          transition={{ duration, repeat: Infinity, ease: "linear", delay }}
        >
          <svg
            viewBox="0 0 100 130"
            className="h-full w-full drop-shadow-[0_18px_22px_rgba(0,0,0,0.55)]"
          >
            <defs>
              <radialGradient id={body} cx="35%" cy="28%" r="80%">
                <stop offset="0%" stopColor="#b37044" />
                <stop offset="45%" stopColor="#6e3c1f" />
                <stop offset="100%" stopColor="#2a1409" />
              </radialGradient>
              <linearGradient id={shine} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#f1ede5" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#f1ede5" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M50 3 C78 3 97 28 97 62 C97 98 76 127 50 127 C24 127 3 98 3 62 C3 28 22 3 50 3 Z"
              fill={`url(#${body})`}
            />
            <path
              d="M53 7 C36 34 62 52 44 78 C36 92 46 108 50 124"
              fill="none"
              stroke="#1d0d06"
              strokeWidth="7"
              strokeLinecap="round"
            />
            <path
              d="M53 7 C36 34 62 52 44 78 C36 92 46 108 50 124"
              fill="none"
              stroke="#8a522f"
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.8"
            />
            <ellipse cx="34" cy="34" rx="16" ry="22" fill={`url(#${shine})`} />
          </svg>
        </motion.div>
      </motion.div>
    </div>
  );
}
