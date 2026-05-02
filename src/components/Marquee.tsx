const items = ["TRAP", "808", "DRILL", "PLUGGNB", "DARK TRAP", "RAGE", "MELODIC TRAP", "HARD TRAP"];

export const Marquee = () => (
  <div className="relative py-6 border-y border-border overflow-hidden bg-foreground text-background">
    <div className="flex animate-marquee whitespace-nowrap">
      {[...items, ...items, ...items, ...items].map((it, i) => (
        <span key={i} className="mx-6 font-display font-black text-3xl md:text-5xl uppercase tracking-tight">
          {it} <span className="mx-3 opacity-50">✶</span>
        </span>
      ))}
    </div>
  </div>
);
