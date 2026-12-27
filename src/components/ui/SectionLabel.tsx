import { cn } from "@/lib/utils";

type SectionLabelProps = {
  index: string;
  children: React.ReactNode;
  dark?: boolean;
  className?: string;
};

export function SectionLabel({
  index,
  children,
  dark = false,
  className,
}: SectionLabelProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 font-heading text-[0.68rem] font-bold uppercase tracking-[0.24em]",
        dark ? "text-charcoal/70" : "text-ivory/70",
        className
      )}
    >
      <span className="h-px w-8 bg-burnt" aria-hidden="true" />
      <span className="text-burnt">{index}</span>
      <span aria-hidden="true" className="text-concrete">
        /
      </span>
      <span>{children}</span>
    </div>
  );
}
