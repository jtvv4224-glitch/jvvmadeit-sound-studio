import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Loader2, ArrowRight, Plus, Check } from "lucide-react";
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
        const data = await storefrontApiRequest(STOREFRONT_QUERY, { first: 1, query: "title:COSMOS*" });
        setProduct(data?.data?.products?.edges?.[0] || null);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const variant = product?.node.variants.edges[0]?.node;
  const img = product?.node.images.edges[0]?.node;
  const price = product?.node.priceRange.minVariantPrice;
  const cleanTitle = product?.node.title?.replace(/^DRUM KIT\s*[-:]\s*/i, "") || "COSMOS";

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
    toast.success(`Added ${cleanTitle}`, { position: "top-center" });
  };

  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden grain">
      <div className="absolute inset-0 grid-bg opacity-60" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-foreground/[0.03] blur-3xl" />

      <img
        src={orb1}
        alt=""
        aria-hidden
        className="absolute top-28 right-[6%] w-32 md:w-44 animate-float opacity-70 invert-img mix-blend-screen pointer-events-none"
      />
      <img
        src={orb2}
        alt=""
        aria-hidden
        className="absolute bottom-20 left-[4%] w-28 md:w-40 animate-float-slow opacity-60 mix-blend-screen pointer-events-none"
      />

      <div className="container relative z-10 grid md:grid-cols-2 gap-12 items-center">
        {/* LEFT : Brand */}
        <div className="space-y-8 animate-fade-up">
          <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            /// EVERY SOUND MADE FROM SCRATCH
          </div>

          <h1 className="text-6xl md:text-8xl lg:text-[9rem] font-black leading-[0.85] tracking-tighter uppercase whitespace-pre-line">
            SOUNDS{"\n"}NOBODY{"\n"}ELSE HAS
          </h1>

          {/* Sub-headline: outcome + "without" (stage-4 sophistication formula) */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed">
            Cook beats that stop artists mid-scroll — <span className="text-foreground font-semibold">without</span> digging
            through Splice, recycled loops, or the presets every other producer already runs. Every sound built from
            scratch by <span className="text-foreground font-semibold">JVVMADEIT</span> and mixed to 32-bit WAV.
          </p>

          {/* Benefit-driven bullets, visible above the fold */}
          <ul className="space-y-2 text-sm md:text-base text-muted-foreground">
            {[
              "Drag-and-drop ready — levels set, tones dialed, zero prep",
              "100% royalty-free — keep every dollar from every placement",
              "Hear full demos before you spend a dime",
            ].map((b) => (
              <li key={b} className="flex items-start gap-2">
                <Check className="w-4 h-4 mt-1 shrink-0 text-foreground" strokeWidth={3} />
                <span>{b}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-3">
            <Button
              asChild
              size="lg"
              className="bg-foreground text-background hover:bg-bone rounded-none px-8 h-14 font-bold uppercase tracking-wider"
            >
              <a href="#kits">
                Browse Kits <ArrowRight className="ml-2 w-4 h-4" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-none px-8 h-14 border-border hover:bg-foreground hover:text-background font-bold uppercase tracking-wider"
            >
              <a href="#about">Why JVVMADEIT?</a>
            </Button>
          </div>

          <div className="flex items-center gap-6 md:gap-10 pt-6 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
            <div>
              <span className="text-foreground text-3xl font-black block font-display">0%</span>
              RECYCLED
            </div>
            <div>
              <span className="text-foreground text-3xl font-black block font-display">32-bit</span>Depth
            </div>
            <div>
              <span className="text-foreground text-3xl font-black block font-display">100%</span>Royalty-Free
            </div>
          </div>
        </div>

        {/* RIGHT : Featured Drop: OASIS */}
        <div
          className="relative animate-fade-up max-w-[280px] lg:max-w-[300px] md:ml-auto"
          style={{ animationDelay: "0.2s" }}
        >
          <div className="absolute -inset-2 border border-border" />

          <div className="relative border border-border bg-card">
            <div className="flex items-center justify-between px-2.5 py-1.5 border-b border-border font-mono text-[9px] uppercase tracking-[0.25em] text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <span className="inline-block w-1.5 h-1.5 bg-foreground animate-pulse" />
                Featured Drop
              </span>
              <span>Out Now</span>
            </div>

            <Link
              to={product ? `/product/${product.node.handle}` : "#kits"}
              className="relative block overflow-hidden grain group"
            >
              {loading ? (
                <div className="aspect-square w-full bg-secondary flex items-center justify-center">
                  <Loader2 className="w-4 h-4 animate-spin" />
                </div>
              ) : img ? (
                <img
                  src={img.url}
                  alt={img.altText || cleanTitle}
                  className="w-full h-auto aspect-square object-cover invert-img transition-transform duration-700 group-hover:scale-105"
                />
              ) : (
                <img
                  src={heroFallback}
                  alt="COSMOS drum kit"
                  className="w-full h-auto aspect-square object-cover invert-img"
                />
              )}
              <div className="absolute inset-0 scanlines opacity-40 pointer-events-none" />
            </Link>

            <div className="p-3 space-y-2 border-t border-border">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-display font-black text-lg leading-none uppercase">{cleanTitle}</h2>
                  <div className="font-mono text-[9px] uppercase tracking-[0.25em] text-muted-foreground mt-0.5">
                    Drum Kit
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-display font-black text-lg leading-none">
                    {price ? `$${parseFloat(price.amount).toFixed(2)}` : "$5.00"}
                  </div>
                </div>
              </div>

              <div className="flex gap-1.5">
                <Button
                  onClick={handleAdd}
                  disabled={isLoading || loading || !variant}
                  className="flex-1 bg-foreground text-background hover:bg-bone rounded-none h-8 font-bold uppercase tracking-wider text-[10px]"
                >
                  {isLoading ? (
                    <Loader2 className="w-3 h-3 animate-spin" />
                  ) : (
                    <>
                      <Plus className="mr-1 w-3 h-3" />
                      Add
                    </>
                  )}
                </Button>
                {product && (
                  <Button
                    asChild
                    variant="outline"
                    className="rounded-none h-8 px-2 border-border hover:bg-foreground hover:text-background font-bold uppercase tracking-wider text-[10px]"
                  >
                    <Link to={`/product/${product.node.handle}`}>
                      Details <ArrowRight className="ml-1 w-3 h-3" />
                    </Link>
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
