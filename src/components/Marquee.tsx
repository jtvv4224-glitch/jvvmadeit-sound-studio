const items = ["TRAP", "DRILL", "R&B", "HIP HOP", "AFROBEAT", "POP", "LO-FI", "JERSEY CLUB"];

export const Marquee = () => (
  <div className="relative py-8 border-y border-border/40 overflow-hidden bg-card/30">
    <div className="flex animate-marquee whitespace-nowrap">
      {[...items, ...items, ...items, ...items].map((it, i) => (
        <span key={i} className="mx-8 font-display font-black text-3xl md:text-5xl uppercase tracking-tight">
          {it} <span className="text-gradient mx-4">✦</span>
        </span>
      ))}
    </div>
  </div>
);
