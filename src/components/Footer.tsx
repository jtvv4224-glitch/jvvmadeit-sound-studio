import { Instagram, Youtube, Twitter } from "lucide-react";

export const Footer = () => (
  <footer id="contact" className="relative border-t border-border/40 py-16 mt-24">
    <div className="container grid md:grid-cols-3 gap-12">
      <div>
        <div className="flex items-center gap-2 mb-4">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-neon-pink via-neon-violet to-neon-cyan flex items-center justify-center font-black text-primary-foreground">J</div>
          <span className="font-display font-bold text-lg">JVVMADEIT</span>
        </div>
        <p className="text-sm text-muted-foreground max-w-xs">
          Sound design studio crafting the future of production.
        </p>
      </div>
      <div>
        <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-4">Catalog</div>
        <ul className="space-y-2 text-sm">
          <li><a href="#kits" className="hover:text-neon-pink transition-colors">Drum Kits</a></li>
          <li><a href="#kits" className="hover:text-neon-pink transition-colors">Sample Packs</a></li>
          <li><a href="#kits" className="hover:text-neon-pink transition-colors">Loops</a></li>
        </ul>
      </div>
      <div>
        <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-4">Connect</div>
        <div className="flex gap-3">
          {[Instagram, Youtube, Twitter].map((Icon, i) => (
            <a key={i} href="#" className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:border-neon-pink hover:text-neon-pink transition-colors">
              <Icon className="w-4 h-4" />
            </a>
          ))}
        </div>
      </div>
    </div>
    <div className="container mt-12 pt-6 border-t border-border/40 flex flex-col md:flex-row justify-between gap-4 text-xs font-mono text-muted-foreground uppercase tracking-widest">
      <div>© 2026 JVVMADEIT // All Rights Reserved</div>
      <div>Made loud.</div>
    </div>
  </footer>
);
