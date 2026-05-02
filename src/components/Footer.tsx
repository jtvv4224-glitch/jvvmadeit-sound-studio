import { Instagram, Youtube, Twitter } from "lucide-react";

export const Footer = () => (
  <footer id="contact" className="relative border-t border-border py-16 mt-0 grain">
    <div className="container grid md:grid-cols-3 gap-12">
      <div>
        <div className="flex items-center gap-2 mb-4">
          <div className="w-9 h-9 bg-foreground text-background flex items-center justify-center font-black">J</div>
          <span className="font-display font-black text-lg uppercase tracking-wider">JVVMADEIT</span>
        </div>
        <p className="text-sm text-muted-foreground max-w-xs">
          Trap producer & sound designer based in the Milwaukee, WI. Kits are built from scratch, mixed and ready to use.
        </p>
      </div>
      <div>
        <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-4">/// Catalog</div>
        <ul className="space-y-2 text-sm uppercase font-medium">
          <li><a href="#kits" className="hover:text-foreground text-muted-foreground transition-colors">Drum Kits</a></li>
          <li><a href="#kits" className="hover:text-foreground text-muted-foreground transition-colors">808 Packs</a></li>
          <li><a href="#kits" className="hover:text-foreground text-muted-foreground transition-colors">Melody Loops</a></li>
        </ul>
      </div>
      <div>
        <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-4">/// Connect</div>
        <div className="flex gap-2">
          {[Instagram, Youtube, Twitter].map((Icon, i) => (
            <a key={i} href="#" className="w-10 h-10 border border-border flex items-center justify-center hover:bg-foreground hover:text-background transition-colors">
              <Icon className="w-4 h-4" />
            </a>
          ))}
        </div>
      </div>
    </div>
    <div className="container mt-12 pt-6 border-t border-border flex flex-col md:flex-row justify-between gap-4 text-[10px] font-mono text-muted-foreground uppercase tracking-[0.25em]">
      <div>© 2026 JVVMADEIT /// All Rights Reserved</div>
      <div>All kits 100% royalty-free.</div>
    </div>
  </footer>
);
