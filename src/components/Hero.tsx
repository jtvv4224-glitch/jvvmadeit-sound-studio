import heroImg from "@/assets/hero-3d.jpg";
import orb1 from "@/assets/orb-1.png";
import orb2 from "@/assets/orb-2.png";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const Equalizer = () => (
  <div className="flex items-end gap-1 h-8">
    {[0.6, 1, 0.4, 0.8, 0.5, 0.9, 0.7, 1, 0.5, 0.8].map((_, i) => (
      <span
        key={i}
        className="w-1 bg-gradient-to-t from-neon-pink to-neon-cyan rounded-full origin-bottom animate-wave"
        style={{ height: "100%", animationDelay: `${i * 0.1}s` }}
      />
    ))}
  </div>
);

export const Hero = () => (
  <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden noise">
    <div className="absolute inset-0 grid-bg opacity-30" />
    <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full bg-neon-pink/20 blur-[120px]" />
    <div className="absolute bottom-0 -left-32 w-[500px] h-[500px] rounded-full bg-neon-cyan/20 blur-[120px]" />

    {/* Floating 3D orbs */}
    <img src={orb1} alt="" aria-hidden className="absolute top-24 right-[8%] w-32 md:w-44 animate-float opacity-90 pointer-events-none" />
    <img src={orb2} alt="" aria-hidden className="absolute bottom-16 left-[5%] w-24 md:w-36 animate-float-slow opacity-80 pointer-events-none" />

    <div className="container relative z-10 grid lg:grid-cols-2 gap-12 items-center">
      <div className="space-y-8 animate-fade-up">
        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full glass border border-neon-pink/30">
          <Equalizer />
          <span className="font-mono text-xs uppercase tracking-widest">New Drop // Vol. 04</span>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-[0.9] tracking-tighter">
          Sound that
          <br />
          <span className="text-gradient animate-pulse-glow inline-block">hits different.</span>
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed">
          Premium sample packs, drum kits & loops engineered by{" "}
          <span className="text-foreground font-semibold">JVVMADEIT</span>. Built for producers who refuse to sound like everyone else.
        </p>

        <div className="flex flex-wrap gap-4">
          <Button asChild size="lg" className="bg-gradient-to-r from-neon-pink via-neon-violet to-neon-cyan text-primary-foreground font-bold rounded-full px-8 h-14 hover:opacity-90 glow-pink">
            <a href="#kits">
              Browse Kits <ArrowRight className="ml-2 w-4 h-4" />
            </a>
          </Button>
          <Button asChild size="lg" variant="outline" className="rounded-full px-8 h-14 border-foreground/20 hover:bg-foreground/5 font-bold">
            <a href="#about">The Story</a>
          </Button>
        </div>

        <div className="flex items-center gap-8 pt-6 font-mono text-xs uppercase tracking-widest text-muted-foreground">
          <div><span className="text-neon-cyan text-2xl font-bold block font-display">100%</span>Royalty-Free</div>
          <div><span className="text-neon-pink text-2xl font-bold block font-display">24bit</span>Studio Quality</div>
          <div><span className="text-neon-violet text-2xl font-bold block font-display">∞</span>Use Forever</div>
        </div>
      </div>

      <div className="relative animate-fade-up" style={{ animationDelay: "0.2s" }}>
        <div className="absolute inset-0 bg-gradient-to-tr from-neon-pink/40 via-neon-violet/30 to-neon-cyan/40 blur-3xl rounded-full animate-pulse-glow" />
        <div className="relative rounded-3xl overflow-hidden border border-white/10 glow-pink">
          <img
            src={heroImg}
            alt="3D sound waveform with neon glow"
            width={1536}
            height={1024}
            className="w-full h-auto"
          />
        </div>
        <div className="absolute -bottom-6 -left-6 glass rounded-2xl p-4 border border-neon-cyan/40 hidden md:block animate-float-slow">
          <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Now Playing</div>
          <div className="font-bold mt-1">Midnight Heat — Loop 03</div>
        </div>
      </div>
    </div>
  </section>
);
