import { Zap, Headphones, Infinity as InfIcon, Download } from "lucide-react";

const features = [
  { icon: Zap, title: "Instant Download", desc: "Files hit your inbox the second checkout clears. No wait, no email delays.", n: "01" },
  { icon: Headphones, title: "Mixed & Ready", desc: "Everything's mixed at 32-bit. Drop it in your session and go.", n: "02" },
  { icon: InfIcon, title: "Royalty-Free", desc: "Use in unlimited beats. No splits, no clearances — yours forever.", n: "03" },
  { icon: Download, title: "Lifetime Access", desc: "Re-download any kit from your account whenever you need it.", n: "04" },
];

export const Features = () => (
  <section id="about" className="relative py-24 md:py-32 grain border-t border-border">
    <div className="absolute inset-0 grid-bg opacity-30" />
    <div className="container relative">
      <div className="max-w-3xl mb-16">
        <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-3">/// 02 — Why JVV</div>
        <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase">
          What you <span className="text-stroke">get.</span>
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-border">
        {features.map((f, i) => (
          <div key={i} className="group relative p-8 border-b border-r border-border bg-card hover:bg-foreground hover:text-background transition-colors">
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
