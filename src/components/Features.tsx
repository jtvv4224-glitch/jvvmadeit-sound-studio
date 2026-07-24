import { ShieldCheck, Fingerprint, Zap, Download, Layers } from "lucide-react";

const features = [
  {
    icon: Fingerprint,
    title: "Sounds with identity",
    desc: "Every sample is sourced and processed by JVVMADEIT, so your drums never sound like a preset a thousand other producers already flipped.",
    n: "01",
  },
  {
    icon: Zap,
    title: "Mixed & ready to cook",
    desc: "Drop straight into your FLP or whatever DAW you run. Levels are set and tones are dialed, so you can start writing right away.",
    n: "02",
  },
  {
    icon: Layers,
    title: "Built from scratch",
    desc: "None of these sounds started life in a free pack with a new filename. Each one went through a real process before it made the cut.",
    n: "03",
  },
  {
    icon: Download,
    title: "Small kit, big results",
    desc: "800GB of samples never finished anyone's track. Kits stay small on purpose, so you spend the session cooking instead of scrolling.",
    n: "04",
  },
];

export const Features = () => (
  <section id="about" className="relative py-24 md:py-32 grain border-t border-border">
    <div className="absolute inset-0 grid-bg opacity-30" />
    <div className="container relative">
      <div className="max-w-3xl mb-16" data-reveal="up">
        <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-3">
          /// 04 : Why JVVMADEIT
        </div>
        <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase">
          Built for <span className="text-stroke">quality.</span>
        </h2>
      <p className="mt-6 text-muted-foreground text-lg max-w-xl leading-relaxed">
        Every kit here is tight, processed, and ready to drop into a session. Sounds that fit the record you're actually making.
      </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-border">
        {features.map((f, i) => (
          <div
            key={i}
            className="group relative p-8 border-b border-r border-border bg-card hover:bg-foreground hover:text-background transition-colors"
            data-reveal="up"
            style={{ "--rd": `${i * 90}ms` } as React.CSSProperties}
          >
            <div className="flex items-start justify-between mb-8">
              <f.icon className="w-6 h-6" strokeWidth={1.5} />
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] opacity-50">/{f.n}</span>
            </div>
            <h3 className="font-display font-black text-2xl mb-2 uppercase">{f.title}</h3>
            <p className="text-sm opacity-70 leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
 
 
