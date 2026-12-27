import {
  CakeSlice,
  Coffee,
  Croissant,
  CupSoda,
  Dumbbell,
  Leaf,
  Salad,
  Sandwich,
  Sparkles,
  Utensils,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

type ArtStyle = {
  icon: LucideIcon;
  from: string;
  via: string;
  to: string;
};

const HOT_COFFEE: Omit<ArtStyle, "icon"> = {
  from: "#4b3023",
  via: "#2d2926",
  to: "#1b1d1f",
};
const COLD_COFFEE: Omit<ArtStyle, "icon"> = {
  from: "#3b3a3d",
  via: "#2a2d30",
  to: "#1a1c1e",
};
const TEA_STYLE: Omit<ArtStyle, "icon"> = {
  from: "#3e4231",
  via: "#2c302a",
  to: "#1b1e1d",
};
const FOOD_STYLE: Omit<ArtStyle, "icon"> = {
  from: "#5b3825",
  via: "#342f2c",
  to: "#1c1e20",
};
const SWEET_STYLE: Omit<ArtStyle, "icon"> = {
  from: "#4a302b",
  via: "#302a29",
  to: "#1b1c1e",
};

const ART: Record<string, ArtStyle> = {
  "protien-series": { ...TEA_STYLE, icon: Dumbbell },
  kombucha: { ...TEA_STYLE, icon: CupSoda },
  "classics-hot-coffee": { ...HOT_COFFEE, icon: Coffee },
  "iced-black-brews": { ...COLD_COFFEE, icon: CupSoda },
  "artisan-coffee": { ...HOT_COFFEE, icon: Coffee },
  "classics-cold-coffee": { ...COLD_COFFEE, icon: CupSoda },
  frappe: { ...COLD_COFFEE, icon: CupSoda },
  tea: { ...TEA_STYLE, icon: Leaf },
  "chai-latte": { ...HOT_COFFEE, icon: Coffee },
  "hot-chocolates": { ...HOT_COFFEE, icon: Coffee },
  "thick-shakes": { ...SWEET_STYLE, icon: CupSoda },
  "real-fruit-smoothies": { ...SWEET_STYLE, icon: CupSoda },
  "iced-tea": { ...TEA_STYLE, icon: CupSoda },
  "ceremonial-matcha": { ...TEA_STYLE, icon: Leaf },
  "tcb-special": { from: "#7a4329", via: "#3d2c26", to: "#1c1d1f", icon: Sparkles },
  burgers: { ...FOOD_STYLE, icon: Sandwich },
  fries: { ...FOOD_STYLE, icon: Utensils },
  "garlic-bread": { ...FOOD_STYLE, icon: Croissant },
  "protien-bowls": { ...TEA_STYLE, icon: Salad },
  sandwich: { ...FOOD_STYLE, icon: Sandwich },
  nachos: { ...FOOD_STYLE, icon: Utensils },
  dessert: { ...SWEET_STYLE, icon: CakeSlice },
};

const FALLBACK: ArtStyle = { ...HOT_COFFEE, icon: Coffee };

type DishArtworkProps = {
  categoryId: string;
  name: string;
  compact?: boolean;
  className?: string;
};

// Used only when the café's public listing has no photo for an item.
export function DishArtwork({
  categoryId,
  name,
  compact = false,
  className,
}: DishArtworkProps) {
  const art = ART[categoryId] ?? FALLBACK;
  const Icon = art.icon;

  return (
    <div
      role="img"
      aria-label={`No dish photo listed for ${name}`}
      className={cn(
        "relative flex h-full w-full items-center justify-center overflow-hidden",
        className
      )}
      style={{
        backgroundImage: `linear-gradient(135deg, ${art.from} 0%, ${art.via} 48%, ${art.to} 100%)`,
      }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.13]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, transparent 0 11px, rgba(241,237,229,.4) 11px 12px)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-ivory/[0.04]"
      />
      <span
        aria-hidden="true"
        className={cn(
          "absolute select-none font-display leading-none text-ivory/[0.055]",
          compact ? "-right-1 -top-2 text-[3.4rem]" : "-right-5 -top-7 text-[8.5rem]"
        )}
      >
        TCB
      </span>
      <div className="relative flex flex-col items-center gap-2">
        <span
          className={cn(
            "flex items-center justify-center rounded-full border border-ivory/15 bg-charcoal/25 text-burnt-light backdrop-blur-sm",
            compact ? "h-7 w-7" : "h-16 w-16"
          )}
        >
          <Icon
            size={compact ? 15 : 29}
            strokeWidth={compact ? 1.6 : 1.4}
            aria-hidden="true"
          />
        </span>
        {!compact && (
          <span className="font-heading text-[0.56rem] font-bold uppercase tracking-[0.24em] text-ivory/50">
            Photo not listed
          </span>
        )}
      </div>
      {!compact && (
        <>
          <span
            aria-hidden="true"
            className="absolute bottom-3 left-3 h-5 w-5 border-b border-l border-burnt/70"
          />
          <span
            aria-hidden="true"
            className="absolute right-3 top-3 h-5 w-5 border-r border-t border-ivory/20"
          />
        </>
      )}
    </div>
  );
}
