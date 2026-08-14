import { Link } from "react-router-dom";
import { Instagram, Youtube } from "lucide-react";

const TikTokIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.17 8.17 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06z" />
  </svg>
);

const socials = [
  { icon: Instagram, href: "https://www.instagram.com/jvvmadeit/" },
  { icon: TikTokIcon, href: "https://www.tiktok.com/@jvvmadeit" },
  { icon: Youtube, href: "https://www.youtube.com/@jvvmadeit" },
];

export const Footer = () => (
  <footer id="contact" className="relative border-t border-border py-16 mt-0 grain">
    <div className="container grid md:grid-cols-3 gap-12">
      <div data-reveal="up">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-9 h-9 bg-foreground text-background flex items-center justify-center font-black">J</div>
          <span className="font-display font-black text-lg uppercase tracking-wider">JVVMADEIT</span>
        </div>
        <p className="text-sm text-muted-foreground max-w-xs">
          Trap producer from Milwaukee, WI. Every kit is sourced and built from scratch, then mixed at 32-bit.
        </p>
      </div>
      <div data-reveal="up" style={{ "--rd": "100ms" } as React.CSSProperties}>
        <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-4">/// Catalog</div>
        <ul className="space-y-2 text-sm uppercase font-medium">
          <li>
            <Link to="/#kits" className="hover:text-foreground text-muted-foreground transition-colors">
              Drum Kits
            </Link>
          </li>
          <li>
            <Link to="/#kits" className="hover:text-foreground text-muted-foreground transition-colors">
              Accent Kits
            </Link>
          </li>
          <li>
            <Link to="/beats" className="hover:text-foreground text-muted-foreground transition-colors">
              Beats
            </Link>
          </li>
        </ul>
      </div>
      <div data-reveal="up" style={{ "--rd": "200ms" } as React.CSSProperties}>
        <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-4">/// Connect</div>
        <div className="flex gap-2">
          {socials.map(({ icon: Icon, href }, i) => (
            <a
              key={i}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 border border-border flex items-center justify-center hover:bg-foreground hover:text-background transition-colors"
            >
              <Icon className="w-4 h-4" />
            </a>
          ))}
        </div>
      </div>
    </div>
    <div className="container mt-12 pt-6 border-t border-border flex flex-col md:flex-row justify-between gap-4 text-[10px] font-mono text-muted-foreground uppercase tracking-[0.25em]" data-reveal="fade">
      <div>© 2026 JVVMADEIT /// All Rights Reserved</div>
      <div>Sounds nobody else has, 100% royalty-free.</div>
    </div>
  </footer>
);
