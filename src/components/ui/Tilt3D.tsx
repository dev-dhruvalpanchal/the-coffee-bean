"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import type { ReactNode } from "react";

type Tilt3DProps = {
  children: ReactNode;
  className?: string;
  /** Max tilt in degrees on each axis. */
  max?: number;
  perspective?: number;
};

// Card that tilts in 3D space as the pointer moves over it.
// With reduced motion, the content stays flat.
export function Tilt3D({
  children,
  className,
  max = 8,
  perspective = 1100,
}: Tilt3DProps) {
  const reduce = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotateXRaw = useTransform(py, [0, 1], [max, -max]);
  const rotateYRaw = useTransform(px, [0, 1], [-max, max]);
  const rotateX = useSpring(rotateXRaw, { stiffness: 170, damping: 20 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 170, damping: 20 });

  return (
    <motion.div
      className={className}
      style={
        reduce
          ? undefined
          : {
              rotateX,
              rotateY,
              transformPerspective: perspective,
              transformStyle: "preserve-3d",
            }
      }
      onPointerMove={
        reduce
          ? undefined
          : (event) => {
              const rect = event.currentTarget.getBoundingClientRect();
              px.set((event.clientX - rect.left) / rect.width);
              py.set((event.clientY - rect.top) / rect.height);
            }
      }
      onPointerLeave={
        reduce
          ? undefined
          : () => {
              px.set(0.5);
              py.set(0.5);
            }
      }
    >
      {children}
    </motion.div>
  );
}
