import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { ProductGrid } from "@/components/ProductGrid";
import { Features } from "@/components/Features";
import { Footer } from "@/components/Footer";
import { IntroAnimation } from "@/components/IntroAnimation";
import { useCartSync } from "@/hooks/useCartSync";
import bannerTypeBeat from "@/assets/banner-typebeat.png";
import bannerRefuse from "@/assets/banner-refuse-average.png";

const Index = () => {
  useCartSync();
  return (
    <main className="relative min-h-screen grain-fixed">
      <IntroAnimation />
      <Navbar />
      <Hero />
      <Marquee />

      {/* Banner 1 — between marquee and product grid */}
      <section className="relative border-t border-b border-border overflow-hidden max-h-[80px]">
        <img
          src={bannerRefuse}
          alt="For producers who refuse to sound average"
          loading="lazy"
          className="w-full h-full object-contain"
        />
      </section>

      <ProductGrid />

      {/* Banner 2 — between product grid and features */}
      <section className="relative border-t border-b border-border overflow-hidden max-h-[80px]">
        <img
          src={bannerTypeBeat}
          alt="Don't sound like a type beat producer"
          loading="lazy"
          className="w-full h-full object-contain"
        />
      </section>

      <Features />
      <Footer />
    </main>
  );
};

export default Index;
