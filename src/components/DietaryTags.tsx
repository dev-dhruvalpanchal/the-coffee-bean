import { Flame, MilkOff, Smile } from "lucide-react";
import type { MenuItem } from "@/lib/types";
import { cn } from "@/lib/utils";

type DietaryTagsProps = {
  item: MenuItem;
  size?: "sm" | "md";
  className?: string;
};

export function DietaryTags({
  item,
  size = "sm",
  className,
}: DietaryTagsProps) {
  const base = cn(
    "inline-flex items-center gap-1.5 border border-concrete/30 bg-charcoal/40 font-heading font-bold uppercase leading-none tracking-[0.12em] text-ivory/70",
    size === "sm" ? "px-2 py-1 text-[0.53rem]" : "px-2.5 py-1.5 text-[0.58rem]",
    className
  );

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {item.veg && (
        <span
          className={base}
          title="Vegetarian, as tagged on the café's Zomato listing"
        >
          <span
            className="flex h-2.5 w-2.5 items-center justify-center border border-green-500"
            aria-hidden="true"
          >
            <span className="h-1 w-1 rounded-full bg-green-400" />
          </span>
          Veg
        </span>
      )}
      {item.spicy && (
        <span
          className={base}
          title="Tagged spicy on the café's Zomato listing"
        >
          <Flame size={11} className="text-burnt-light" aria-hidden="true" />
          Spicy
        </span>
      )}
      {item.kidFriendly && (
        <span
          className={base}
          title="Tagged kid-friendly on the café's Zomato listing"
        >
          <Smile size={11} className="text-burnt-light" aria-hidden="true" />
          Kid-friendly
        </span>
      )}
      {item.notVegan && (
        <span
          className={base}
          title="Tagged not vegan on the café's Zomato listing"
        >
          <MilkOff size={11} className="text-burnt-light" aria-hidden="true" />
          Not vegan
        </span>
      )}
    </div>
  );
}
