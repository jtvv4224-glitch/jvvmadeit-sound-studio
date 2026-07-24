import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { ProductGrid } from "@/components/ProductGrid";
import { TrustBar } from "@/components/TrustBar";
import { Testimonials } from "@/components/Testimonials";
import { Features } from "@/components/Features";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";

import { useCartSync } from "@/hooks/useCartSync";
import bannerTypeBeat from "@/assets/banner-typebeat.png";
import bannerRefuse from "@/assets/banner-refuse-average.png";

const Index = () => {
  useCartSync();
  return (
    <main className="relative min-h-screen grain-fixed">
      
      <Navbar />
      <Hero />
      <Marquee />

      {/* Banner 1 : between marquee and product grid */}
      <section className="relative border-t border-b border-border flex justify-center py-4">
        <img
          src={bannerRefuse}
          alt="For producers who refuse to sound average"
          loading="lazy"
          className="w-[85%] max-w-md md:max-w-[40%] h-auto"
          data-reveal="up"
        />
      </section>

      {/* Offer (kits) → objections → proof → education → risk reversal + FAQ */}
      <ProductGrid />
      <TrustBar />
      <Testimonials />
      <Features />
      <FAQ />
      <Footer />
    </main>
  );
};

export default Index;
 
