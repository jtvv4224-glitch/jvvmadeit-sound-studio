import heroImg from "@/assets/hero-3d.jpg";
import orb1 from "@/assets/orb-1.png";
import orb2 from "@/assets/orb-2.png";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const Equalizer = () => (
  <div className="flex items-end gap-1 h-6">
    {[0.6, 1, 0.4, 0.8, 0.5, 0.9, 0.7, 1, 0.5, 0.8].map((_, i) => (
      <span
        key={i}
        className="w-[3px] bg-foreground rounded-sm origin-bottom animate-wave"
        style={{ height: "100%", animationDelay: `${i * 0.1}s` }}
      />
    ))}
  </div>
);

export const Hero = () => (
  <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden grain">
    <div className="absolute inset-0 grid-bg opacity-60" />
    <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-foreground/[0.03] blur-3xl" />

    {/* Floating 3D objects */}
    <img src={orb1} alt="" aria-hidden className="absolute top-28 right-[6%] w-32 md:w-44 animate-float opacity-70 invert-img mix-blend-screen pointer-events-none" />
    <img src={orb2} alt="" aria-hidden className="absolute bottom-20 left-[4%] w-28 md:w-40 animate-float-slow opacity-60 mix-blend-screen pointer-events-none" />

    <div className="container relative z-10 grid lg:grid-cols-2 gap-12 items-center">
      <div className="space-y-8 animate-fade-up">
        <div className="inline-flex items-center gap-3 px-4 py-2 border border-border bg-background/60 backdrop-blur">
          <Equalizer />
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Vol.04 // Trap Drum Kit</span>
        </div>

        <h1 className="text-6xl md:text-8xl lg:text-[9rem] font-black leading-[0.85] tracking-tighter uppercase">
          Hard
          <br />
          <span className="text-stroke">808s.</span>
          <br />
          No mercy.
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed">
          <span className="text-foreground font-semibold">JVVMADEIT</span> — trap drum kits, melody loops & 808s for producers cooking in the dark.
        </p>

        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg" className="bg-foreground text-background hover:bg-bone rounded-none px-8 h-14 font-bold uppercase tracking-wider">
            <a href="#kits">
              Cop a Kit <ArrowRight className="ml-2 w-4 h-4" />
            </a>
          </Button>
          <Button asChild size="lg" variant="outline" className="rounded-none px-8 h-14 border-border hover:bg-foreground hover:text-background font-bold uppercase tracking-wider">
            <a href="#about">The Lab</a>
          </Button>
        </div>

        <div className="flex items-center gap-6 md:gap-10 pt-6 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
          <div><span className="text-foreground text-3xl font-black block font-display">808</span>Knock</div>
          <div><span className="text-foreground text-3xl font-black block font-display">24b</span>Studio</div>
          <div><span className="text-foreground text-3xl font-black block font-display">∞</span>Royalty-Free</div>
        </div>
      </div>

      <div className="relative animate-fade-up" style={{ animationDelay: "0.2s" }}>
        <div className="absolute -inset-4 border border-border" />
        <div className="absolute top-3 left-3 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground z-10">/// 001</div>
        <div className="relative overflow-hidden grain border border-border">
          <img
            src={heroImg}
            alt="Distorted chrome 808 subwoofer"
            width={1536}
            height={1024}
            className="w-full h-auto invert-img"
          />
          <div className="absolute inset-0 scanlines opacity-50" />
        </div>
        <div className="absolute -bottom-4 -right-4 bg-foreground text-background px-4 py-3 hidden md:block">
          <div className="font-mono text-[10px] uppercase tracking-[0.25em] opacity-70">Now playing</div>
          <div className="font-bold mt-1 uppercase">Trap Soul — Loop 03</div>
        </div>
      </div>
    </div>
  </section>
);
