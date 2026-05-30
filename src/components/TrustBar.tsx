/**
 * TrustBar — VOC-informed objection crusher.
 * Addresses the three biggest purchase blockers identified in research:
 * 1. "90% of kits are recycled" skepticism
 * 2. Kit fatigue / already own too many sounds
 * 3. Fear of sounding like everyone else / not getting placements
 */

const objections = [
  {
    n: "01",
    fear: "\"I've been burned by kits before.\"",
    answer:
      "Every kit has audio demos so you hear the sounds in context before you buy. No guessing. No regret.",
  },
  {
    n: "02",
    fear: "\"I already have 800GB of sounds.\"",
    answer:
      "More sounds won't fix the problem. A tight kit of sounds you've never heard before will. That's the whole point.",
  },
  {
    n: "03",
    fear: "\"These are probably just renamed Splice samples.\"",
    answer:
      "They're not. Built from scratch, hardware-processed, and exclusive to this store. If it ever shows up on Splice, it gets pulled.",
  },
];

export const TrustBar = () => (
  <section className="relative py-24 md:py-32 border-t border-border grain">
    <div className="container">
      <div className="max-w-3xl mb-16">
        <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-3">
          /// 03 — Real Talk
        </div>
        <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase">
          We know what <span className="text-stroke">you're thinking.</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-border">
        {objections.map((o, i) => (
          <div
            key={i}
            className="group p-8 border-b border-r border-border bg-card hover:bg-foreground hover:text-background transition-colors"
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
