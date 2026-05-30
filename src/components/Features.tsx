import { ShieldCheck, Fingerprint, Zap, Download } from "lucide-react";

const features = [
  {
    icon: Fingerprint,
    title: "Sounds Nobody Else Has",
    desc: "Every sample is sourced and built by jvvmadeit, not pulled from anywhere else, not a renamed file from 2008. If you've heard it before, it won't be here.",
    n: "01",
  },
  {
    icon: Zap,
    title: "Mixed & Ready to cook up",
    desc: "Drop it straight into your FLP",
    n: "02",
  },
  {
    icon: ShieldCheck,
    title: "Royalty-Free Forever",
    desc: "Use in unlimited beats. No splits, no clearances, yours the second you check out.",
    n: "03",
  },
  {
    icon: Download,
    title: "Small Kit. Big Results.",
    desc: "You don't need 800GB. You need the right 200 sounds. Every kit is tight on purpose — so you actually use it instead of scrolling forever.",
    n: "04",
  },
];

export const Features = () => (
  <section id="about" className="relative py-24 md:py-32 grain border-t border-border">
    <div className="absolute inset-0 grid-bg opacity-30" />
    <div className="container relative">
      <div className="max-w-3xl mb-16">
        <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-3">
          /// 02 — Why JVV
        </div>
        <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase">
          Not another <span className="text-stroke">kit.</span>
        </h2>
      <p className="mt-6 text-muted-foreground text-lg max-w-xl leading-relaxed">
        "90% of the time they're just recycled sounds." We've read every comment about your drum kits sounding like the
        same recycled Metro Boomin kit from 2016. That's why we built these differently.
      </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-border">
        {features.map((f, i) => (
          <div
            key={i}
            className="group relative p-8 border-b border-r border-border bg-card hover:bg-foreground hover:text-background transition-colors"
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
