import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { ProductGrid } from "@/components/ProductGrid";
import { Features } from "@/components/Features";
import { Footer } from "@/components/Footer";
import { Seo } from "@/components/Seo";

import { useCartSync } from "@/hooks/useCartSync";
import bannerTypeBeat from "@/assets/banner-typebeat.png";
import bannerRefuse from "@/assets/banner-refuse-average.png";

const Index = () => {
  useCartSync();
  return (
    <main className="relative min-h-screen grain-fixed">
      <Seo
        title="JVVMADEIT: Drum Kits &amp; Sample Packs"
        description="Royalty-free trap drum kits and accent kits by JVVMADEIT. Built from scratch, layered, mixed and mastered to 32-bit wav."
        path="/"
      />
      
      
      <Navbar />
      <Hero />
      <Marquee />

      {/* Banner 1 : between marquee and product grid */}
      <section className="relative border-t border-b border-border hidden md:flex justify-center py-4">
        <img
          src={bannerRefuse}
          alt="For producers who refuse to sound average"
          loading="lazy"
          className="max-w-[40%] h-auto"
          data-reveal="up"
        />
      </section>

      <ProductGrid />


      <Features />
      <Footer />
    </main>
  );
};

export default Index;
 
