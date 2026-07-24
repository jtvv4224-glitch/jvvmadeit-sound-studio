/**
 * TrustBar answers the three doubts producers raise most often before buying:
 * recycled-kit skepticism, sample-library fatigue, and the fear of sounding
 * like everyone else.
 */

const objections = [
  {
    n: "01",
    fear: "\"I've been burned by kits before.\"",
    answer:
      "Every kit has audio demos, so you hear the sounds in context before you spend a dollar on them.",
  },
  {
    n: "02",
    fear: "\"I already have 800GB of sounds.\"",
    answer:
      "That's exactly why these kits stay small. A few hundred sounds you'll actually reach for do more for your sessions than another folder you open once.",
  },
  {
    n: "03",
    fear: "\"Will this work for my sound?\"",
    answer:
      "The demos are played with the exact sounds in the kit. Press play and you'll know within thirty seconds whether it fits what you make.",
  },
  {
    n: "04",
    fear: "\"What happens when my track gets placed?\"",
    answer:
      "Every kit is 100% royalty-free. Use the sounds in commercial releases and keep everything you earn — no clearance emails, no splits, no surprises.",
  },
];

export const TrustBar = () => (
  <section className="relative py-24 md:py-32 border-t border-border grain">
    <div className="container">
      <div className="max-w-3xl mb-16" data-reveal="up">
        <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-3">
          /// 02 : Real Talk
        </div>
        <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase">
          Yeah, we <span className="text-stroke">heard you.</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-border">
        {objections.map((o, i) => (
          <div
            key={i}
            className="group p-8 border-b border-r border-border bg-card hover:bg-foreground hover:text-background transition-colors"
            data-reveal="up"
            style={{ "--rd": `${i * 90}ms` } as React.CSSProperties}
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] opacity-50 block mb-6">
              /{o.n}
            </span>
            <p className="font-display font-black text-xl uppercase leading-tight mb-4 opacity-40 group-hover:opacity-30">
              {o.fear}
            </p>
            <p className="text-sm opacity-70 leading-relaxed">{o.answer}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
