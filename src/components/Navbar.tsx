import { Link } from "react-router-dom";
import { CartDrawer } from "./CartDrawer";

export const Navbar = () => (
  <header className="fixed top-0 inset-x-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
    <div className="container flex items-center justify-between py-4">
      <Link to="/" className="flex items-center gap-2 group">
        <div className="w-9 h-9 bg-foreground text-background flex items-center justify-center font-black transition-transform group-hover:rotate-12">
          J
        </div>
        <span className="font-display font-black text-lg uppercase tracking-wider">JVVMADEIT</span>
      </Link>
      <nav className="hidden md:flex items-center gap-8 text-xs font-mono uppercase tracking-[0.25em] text-muted-foreground">
        <a href="#kits" className="hover:text-foreground transition-colors">Kits</a>
        <a href="#about" className="hover:text-foreground transition-colors">About</a>
        <a href="#contact" className="hover:text-foreground transition-colors">Contact</a>
      </nav>
      <CartDrawer />
    </div>
  </header>
);
