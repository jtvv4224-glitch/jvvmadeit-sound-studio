const items = ["NOT ON SPLICE", "PLACEMENT READY", "0% RECYCLED", "BUILT DIFFERENT", "HARD-HITTING DRUMS", "MADE IN MILWAUKEE", "INDUSTRY QUALITY", "COOK UP SOMETHING UNIQUE"];

export const Marquee = () => (
  <div className="relative py-6 border-y border-border overflow-hidden bg-foreground text-background">
    <div className="flex animate-marquee whitespace-nowrap hover:[animation-play-state:paused]">
      {[...items, ...items, ...items, ...items].map((it, i) => (
        <span key={i} className="mx-6 font-display font-black text-3xl md:text-5xl uppercase tracking-tight">
          {it} <span className="mx-3 opacity-50">✶</span>
        </span>
      ))}
    </div>
  </div>
);
