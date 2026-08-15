import { Link } from "react-router-dom";
import logoAsset from "@/assets/jvv-logo.jpeg.asset.json";
import { CartButton } from "./CartButton";

export const Navbar = () => (
  <header className="fixed top-0 inset-x-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
    <div className="container flex items-center justify-between py-4">
      <Link to="/" className="flex items-center gap-2 group">
        <img
          src={logoAsset.url}
          alt="JVVMADEIT"
          className="w-9 h-9 rounded-full object-cover transition-transform group-hover:rotate-12"
        />
        <span className="font-display font-black text-lg uppercase tracking-wider">JVVMADEIT</span>
      </Link>
      <nav className="flex items-center gap-4 md:gap-8 text-[10px] md:text-xs font-mono uppercase tracking-[0.2em] md:tracking-[0.25em] text-muted-foreground">
        <Link to="/#kits" className="nav-underline hover:text-foreground transition-colors">Kits</Link>
        <Link to="/beats" className="nav-underline hover:text-foreground transition-colors">Beats</Link>
      </nav>
      <CartButton />
    </div>
  </header>
);
