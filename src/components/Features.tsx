import { Zap, Headphones, Infinity as InfIcon, Download } from "lucide-react";

const features = [
  { icon: Zap, title: "Instant Delivery", desc: "Files hit your inbox the second checkout clears.", color: "neon-pink" },
  { icon: Headphones, title: "Studio Quality", desc: "Mixed & mastered at 24-bit. Mix-ready out the box.", color: "neon-cyan" },
  { icon: InfIcon, title: "Royalty-Free", desc: "Use in unlimited projects. Keep 100% of your royalties.", color: "neon-violet" },
  { icon: Download, title: "Lifetime Access", desc: "Re-download anytime from your account.", color: "neon-lime" },
];

export const Features = () => (
  <section id="about" className="relative py-24 md:py-32 overflow-hidden">
    <div className="absolute inset-0 grid-bg opacity-20" />
    <div className="container relative">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <div className="font-mono text-xs uppercase tracking-[0.3em] text-neon-pink mb-3">// 02 — Why us</div>
        <h2 className="text-4xl md:text-6xl font-black tracking-tighter">
          Built for <span className="text-gradient">producers.</span>
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((f, i) => (
          <div key={i} className="group relative p-8 rounded-2xl glass border border-border/60 hover:border-neon-pink/40 transition-all hover:-translate-y-1">
            <div className={`w-12 h-12 rounded-xl bg-${f.color}/10 border border-${f.color}/30 flex items-center justify-center mb-4`}>
              <f.icon className={`w-5 h-5 text-${f.color}`} />
            </div>
            <h3 className="font-display font-bold text-xl mb-2">{f.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
