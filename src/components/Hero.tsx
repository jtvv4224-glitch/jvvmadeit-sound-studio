import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Loader2, ArrowRight, Plus } from "lucide-react";
import orb1 from "@/assets/orb-1.png";
import orb2 from "@/assets/orb-2.png";
import heroFallback from "@/assets/hero-3d.jpg";
import { Button } from "@/components/ui/button";
import { ShopifyProduct, STOREFRONT_QUERY, storefrontApiRequest } from "@/lib/shopify";
import { useCartStore } from "@/stores/cartStore";
import { toast } from "sonner";

export const Hero = () => {
  const [product, setProduct] = useState<ShopifyProduct | null>(null);
  const [loading, setLoading] = useState(true);
  const addItem = useCartStore((s) => s.addItem);
  const isLoading = useCartStore((s) => s.isLoading);

  useEffect(() => {
    (async () => {
      try {
        const data = await storefrontApiRequest(STOREFRONT_QUERY, { first: 1, query: "title:OASIS*" });
        setProduct(data?.data?.products?.edges?.[0] || null);
      } catch (e) { console.error(e); }
      finally { setLoading(false); }
    })();
  }, []);

  const variant = product?.node.variants.edges[0]?.node;
  const img = product?.node.images.edges[0]?.node;
  const price = product?.node.priceRange.minVariantPrice;

  const handleAdd = async () => {
    if (!product || !variant) return;
    await addItem({
      product,
      variantId: variant.id,
      variantTitle: variant.title,
      price: variant.price,
      quantity: 1,
      selectedOptions: variant.selectedOptions || [],
    });
    toast.success(`Added ${product.node.title}`, { position: "top-center" });
  };

  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden grain">
      <div className="absolute inset-0 grid-bg opacity-60" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-foreground/[0.03] blur-3xl" />

      <img src={orb1} alt="" aria-hidden className="absolute top-28 right-[6%] w-32 md:w-44 animate-float opacity-70 invert-img mix-blend-screen pointer-events-none" />
      <img src={orb2} alt="" aria-hidden className="absolute bottom-20 left-[4%] w-28 md:w-40 animate-float-slow opacity-60 mix-blend-screen pointer-events-none" />

      <div className="container relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        {/* LEFT — Featured product */}
        <div className="space-y-6 animate-fade-up order-2 lg:order-1">
          <div className="font-mono text-[10px] uppercase tracking-[0.35em] text-muted-foreground flex items-center gap-3">
            <span className="inline-block w-2 h-2 bg-foreground animate-pulse" />
            /// Featured Drop — Out Now
          </div>

          <h1 className="text-6xl md:text-7xl lg:text-8xl font-black leading-[0.85] tracking-tighter uppercase">
            {product?.node.title?.replace(/^ACCENT KIT\s*[-—]\s*/i, "") || "OASIS"}
            <br />
            <span className="text-stroke text-4xl md:text-5xl lg:text-6xl">Accent Kit</span>
          </h1>

          <p className="text-base md:text-lg text-muted-foreground max-w-xl leading-relaxed">
            {product?.node.description ||
              "Melodic accents and phrases for any track — arps, synth stabs, string phrases. 32-bit, royalty-free, ready to load into your FLP."}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Price</div>
              <div className="font-display font-black text-5xl leading-none">
                {price ? `$${parseFloat(price.amount).toFixed(2)}` : "$5.00"}
              </div>
            </div>
            <div className="h-12 w-px bg-border mx-2 hidden sm:block" />
            <div className="flex flex-wrap gap-3">
              <Button
                onClick={handleAdd}
                disabled={isLoading || loading || !variant}
                size="lg"
                className="bg-foreground text-background hover:bg-bone rounded-none px-8 h-14 font-bold uppercase tracking-wider"
              >
                {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <><Plus className="mr-2 w-4 h-4" />Add to Cart</>}
              </Button>
              {product && (
                <Button asChild size="lg" variant="outline" className="rounded-none px-6 h-14 border-border hover:bg-foreground hover:text-background font-bold uppercase tracking-wider">
                  <Link to={`/product/${product.node.handle}`}>
                    Details <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
              )}
              <Button asChild size="lg" variant="outline" className="rounded-none px-6 h-14 border-border hover:bg-foreground hover:text-background font-bold uppercase tracking-wider">
                <a href="#kits">All Kits</a>
              </Button>
            </div>
          </div>

          <div className="flex items-center gap-6 md:gap-10 pt-6 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground border-t border-border">
            <div className="pt-6"><span className="text-foreground text-2xl font-black block font-display">32-bit</span>Depth</div>
            <div className="pt-6"><span className="text-foreground text-2xl font-black block font-display">∞</span>Royalty-Free</div>
            <div className="pt-6"><span className="text-foreground text-2xl font-black block font-display">FLP</span>Ready</div>
          </div>

          <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground pt-2">
            By <span className="text-foreground font-semibold">JVVMADEIT</span> — Sound Kits
          </div>
        </div>

        {/* RIGHT — Product artwork */}
        <div className="relative animate-fade-up order-1 lg:order-2" style={{ animationDelay: "0.15s" }}>
          <div className="absolute -inset-4 border border-border" />
          <div className="absolute top-3 left-3 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground z-10">/// 001 — OASIS</div>
          <Link to={product ? `/product/${product.node.handle}` : "#kits"} className="relative block overflow-hidden grain border border-border group">
            {loading ? (
              <div className="aspect-square w-full bg-secondary flex items-center justify-center">
                <Loader2 className="w-6 h-6 animate-spin" />
              </div>
            ) : img ? (
              <img
                src={img.url}
                alt={img.altText || product!.node.title}
                className="w-full h-auto aspect-square object-cover invert-img transition-transform duration-700 group-hover:scale-105"
              />
            ) : (
              <img src={heroFallback} alt="OASIS accent kit" className="w-full h-auto invert-img" />
            )}
            <div className="absolute inset-0 scanlines opacity-50 pointer-events-none" />
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background/90 to-transparent flex items-end justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-foreground">Accent Kit</span>
              <span className="font-display font-black text-xl">{price ? `$${parseFloat(price.amount).toFixed(2)}` : ""}</span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
};
