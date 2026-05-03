import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { ProductGrid } from "@/components/ProductGrid";
import { Features } from "@/components/Features";
import { Footer } from "@/components/Footer";
import { IntroAnimation } from "@/components/IntroAnimation";
import { useCartSync } from "@/hooks/useCartSync";

const Index = () => {
  useCartSync();
  return (
    <main className="relative min-h-screen grain-fixed">
      <IntroAnimation />
      <Navbar />
      <Hero />
      <Marquee />
      <ProductGrid />
      <Features />
      <Footer />
    </main>
  );
};

export default Index;
