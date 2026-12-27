const words = [
  "Espresso",
  "Slow brews",
  "Ceremonial matcha",
  "Thick shakes",
  "Comfort plates",
  "Desserts",
  "Open till midnight",
];

function MarqueeGroup({ hidden = false }: { hidden?: boolean }) {
  return (
    <div
      className="flex shrink-0 items-center"
      aria-hidden={hidden ? "true" : undefined}
    >
      {words.map((word) => (
        <span key={word} className="flex items-center">
          <span className="whitespace-nowrap px-5 py-3.5 font-display text-2xl uppercase tracking-[0.07em] sm:px-7 md:text-[1.8rem]">
            {word}
          </span>
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 shrink-0 rotate-45 bg-charcoal/70"
          />
        </span>
      ))}
    </div>
  );
}

export function Marquee() {
  return (
    <div
      className="relative z-10 overflow-hidden border-y border-charcoal/25 bg-burnt text-charcoal"
      role="region"
      aria-label="Menu highlights"
    >
      <div className="marquee-track">
        <MarqueeGroup />
        <MarqueeGroup hidden />
      </div>
    </div>
  );
}
