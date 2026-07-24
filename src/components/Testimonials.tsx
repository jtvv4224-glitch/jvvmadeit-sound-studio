/**
 * Social proof section. Reviews should each overcome an objection or seed a
 * belief ("belief change work") — not exist for their own sake.
 *
 * !! IMPORTANT: The quotes below are PLACEHOLDERS. Replace them with real
 * customer quotes before going live (DMs, comments, emails from actual buyers).
 * Best source: ask past buyers "what almost kept you from buying?" and use
 * their answers here and in the FAQ.
 */

const testimonials = [
  {
    quote:
      "PLACEHOLDER — swap with a real quote about sounding different, e.g. an artist asking what kit the drums came from.",
    name: "Producer Name",
    detail: "Bought COSMOS",
    seeds: "belief: these sounds get noticed",
  },
  {
    quote:
      "PLACEHOLDER — swap with a real quote about workflow speed, e.g. finishing a beat the same night the kit dropped.",
    name: "Producer Name",
    detail: "Bought OASIS",
    seeds: "belief: drag-and-drop ready is real",
  },
  {
    quote:
      "PLACEHOLDER — swap with a real quote from a skeptic, e.g. someone burned by recycled kits who found this different.",
    name: "Producer Name",
    detail: "Repeat buyer",
    seeds: "objection: burned by kits before",
  },
];

export const Testimonials = () => (
  <section className="relative py-24 md:py-32 border-t border-border grain">
    <div className="container">
      <div className="max-w-3xl mb-16" data-reveal="up">
        <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-3">
          /// 03 : The Proof
        </div>
        <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase">
          Producers <span className="text-stroke">cooking.</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-border">
        {testimonials.map((t, i) => (
          <figure
            key={i}
            className="p-8 border-b border-r border-border bg-card flex flex-col justify-between gap-6"
            data-reveal="up"
            style={{ "--rd": `${i * 90}ms` } as React.CSSProperties}
          >
            <blockquote className="text-sm leading-relaxed text-muted-foreground">
              "{t.quote}"
            </blockquote>
            <figcaption className="font-mono text-[10px] uppercase tracking-[0.25em]">
              <span className="text-foreground block">{t.name}</span>
              <span className="text-muted-foreground">{t.detail}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);
