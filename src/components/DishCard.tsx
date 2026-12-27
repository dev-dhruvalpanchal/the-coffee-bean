"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { Eye } from "lucide-react";
import Image from "next/image";
import { NO_DESCRIPTION_COPY } from "@/lib/menu";
import type { MenuItem } from "@/lib/types";
import { formatINR } from "@/lib/utils";
import { DietaryTags } from "./DietaryTags";
import { DishArtwork } from "./DishArtwork";

type DishCardProps = {
  item: MenuItem;
  onOpen: (id: string) => void;
};

// Compact horizontal card with a soft 3D tilt that follows the pointer.
export function DishCard({ item, onOpen }: DishCardProps) {
  const reduce = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotateXRaw = useTransform(py, [0, 1], [6, -6]);
  const rotateYRaw = useTransform(px, [0, 1], [-7, 7]);
  const rotateX = useSpring(rotateXRaw, { stiffness: 220, damping: 22 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 220, damping: 22 });

  return (
    <motion.article
      style={
        reduce ? undefined : { rotateX, rotateY, transformPerspective: 900 }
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
      className="group relative h-full overflow-hidden border border-concrete/25 bg-[#25282b] shadow-[0_18px_40px_-30px_rgba(0,0,0,0.95)] transition-[border-color,box-shadow] duration-500 hover:border-burnt/65 hover:shadow-[0_26px_50px_-26px_rgba(0,0,0,0.95)]"
    >
      <button
        type="button"
        onClick={() => onOpen(item.id)}
        aria-label={`View details for ${item.name}, ${formatINR(item.price)}`}
        className="flex w-full items-center gap-3 p-2.5 text-left sm:gap-3.5 sm:p-3"
      >
        <span className="relative block h-[5.5rem] w-[5.5rem] shrink-0 overflow-hidden bg-graphite sm:h-24 sm:w-24">
          {item.image ? (
            <Image
              src={item.image}
              alt={item.name}
              fill
              sizes="96px"
              quality={78}
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />
          ) : (
            <DishArtwork categoryId={item.categoryId} name={item.name} compact />
          )}
          {item.houseSpecial && (
            <span className="pointer-events-none absolute left-1 top-1 h-2 w-2 rotate-45 bg-burnt" aria-hidden="true" />
          )}
        </span>

        <span className="flex min-w-0 flex-1 flex-col">
          <span className="flex items-center gap-2">
            <span className="truncate font-heading text-[0.55rem] font-bold uppercase tracking-[0.16em] text-burnt-light/90">
              {item.houseSpecial ? "TCB Special" : item.category}
            </span>
          </span>
          <span className="mt-0.5 block truncate font-heading text-[0.95rem] font-semibold leading-snug text-ivory transition-colors duration-300 group-hover:text-burnt-light sm:text-base">
            {item.name}
          </span>
          <span className="mt-0.5 line-clamp-1 block text-[0.72rem] leading-snug text-ivory/50">
            {item.ingredients || item.description || NO_DESCRIPTION_COPY}
          </span>
          <span className="mt-2 flex items-end justify-between gap-2">
            <span className="flex flex-wrap items-center gap-1">
              <DietaryTags item={item} />
            </span>
            <span className="flex shrink-0 items-center gap-2">
              <span className="font-display text-[1.6rem] leading-none text-burnt-light">
                {formatINR(item.price)}
              </span>
              <span className="flex h-8 w-8 items-center justify-center border border-concrete/40 text-ivory/65 transition-colors duration-300 group-hover:border-burnt group-hover:bg-burnt group-hover:text-charcoal">
                <Eye size={14} aria-hidden="true" />
              </span>
            </span>
          </span>
        </span>
      </button>
    </motion.article>
  );
}
