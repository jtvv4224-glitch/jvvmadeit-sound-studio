import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Loader2, Plus, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AudioPlayer } from "@/components/AudioPlayer";
import { PRODUCT_BY_HANDLE_QUERY, storefrontApiRequest } from "@/lib/shopify";
import { useCartStore } from "@/stores/cartStore";
import { toast } from "sonner";

const ProductDetail = () => {
  const { handle } = useParams();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const addItem = useCartStore((s) => s.addItem);
  const isLoading = useCartStore((s) => s.isLoading);

  useEffect(() => {
    (async () => {
      try {
        const data = await storefrontApiRequest(PRODUCT_BY_HANDLE_QUERY, { handle });
        setProduct(data?.data?.product);
      } finally { setLoading(false); }
    })();
  }, [handle]);

  const variant = product?.variants?.edges[0]?.node;
  const img = product?.images?.edges[0]?.node;

  const handleAdd = async () => {
    if (!variant || !product) return;
    await addItem({
      product: { node: product },
      variantId: variant.id,
      variantTitle: variant.title,
      price: variant.price,
      quantity: 1,
      selectedOptions: variant.selectedOptions || [],
    });
    toast.success(`Added ${product.title}`, { position: "top-center" });
  };

  return (
    <main className="relative min-h-screen grain">
      <Navbar />
      <section className="container pt-32 pb-16">
        <Link to="/" className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-muted-foreground hover:text-foreground mb-8">
          <ArrowLeft className="w-4 h-4" /> Back
        </Link>

        {loading ? (
          <div className="flex items-center justify-center py-32"><Loader2 className="w-6 h-6 animate-spin" /></div>
        ) : !product ? (
          <div className="text-center py-32"><h1 className="text-3xl font-display uppercase">Product not found</h1></div>
        ) : (
          <div className="grid md:grid-cols-2 gap-12">
            <div className="relative" data-reveal="left">
              <div className="border border-border overflow-hidden grain">
                {img ? <img src={img.url} alt={img.altText || product.title} className="w-full h-auto invert-img" /> : <div className="aspect-square bg-secondary" />}
              </div>
            </div>
            <div className="space-y-6" data-reveal="right" style={{ "--rd": "120ms" } as React.CSSProperties}>
              <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">/// JVVMADEIT</div>
              <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase">{product.title}</h1>
              <div className="text-4xl font-display font-black">
                {product.priceRange.minVariantPrice.currencyCode === "USD" ? "$" : ""}
                {parseFloat(product.priceRange.minVariantPrice.amount).toFixed(2)}
              </div>
              <p className="text-muted-foreground leading-relaxed text-lg border-t border-border pt-6">{product.description || "Drum kit by JVVMADEIT."}</p>

              {/* What you get — benefit bullets near the offer */}
              <ul className="space-y-2 text-sm text-muted-foreground border-t border-border pt-6">
                {[
                  "32-bit WAV files, organized and labeled",
                  "100% royalty-free — keep every placement dollar",
                  "Instant download, works in any DAW",
                  "Every sound built from scratch, sold only here",
                ].map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <Check className="w-4 h-4 mt-0.5 shrink-0 text-foreground" strokeWidth={3} />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              {(product.handle?.toLowerCase().includes("cosmos") || product.title?.toLowerCase().includes("cosmos")) && (
                <AudioPlayer src="/audio/neon.mp3" label="NEON - MADE WITH THIS KIT" />
              )}
              {(product.handle?.toLowerCase().includes("nine-vicious") || product.title?.toLowerCase().includes("nine vicious")) && (
                <AudioPlayer src="/audio/nine-vicious-why.mp3" label="PREVIEW - TAGGED" />
              )}
              {(product.handle?.toLowerCase().includes("lelo") || product.handle?.toLowerCase().includes("crystal") || product.title?.toLowerCase().includes("lelo") || product.title?.toLowerCase().includes("crystal")) && (
                <AudioPlayer src="/audio/lelo-crystal.mp3" label="PREVIEW - TAGGED" />
              )}
              {(product.handle?.toLowerCase().includes("top-floor") || product.title?.toLowerCase().includes("top floor")) && (
                <AudioPlayer src="/audio/top-floor.mp3" label="PREVIEW - TAGGED" />
              )}
              {(product.handle?.toLowerCase().includes("oasis") || product.title?.toLowerCase().includes("oasis")) && (
                <AudioPlayer src="/audio/oasis-sunset.mp3" label="SUNSET - MADE WITH THIS KIT" />
              )}
              {(product.handle?.toLowerCase().includes("ken-carson") || product.handle?.toLowerCase().includes("xperiment") || product.handle?.toLowerCase().includes("lab") || product.title?.toLowerCase().includes("ken carson") || product.title?.toLowerCase().includes("xperiment") || product.title?.toLowerCase().includes("lab")) && (
                <AudioPlayer src="/audio/ken-carson-lab.mp3" label="PREVIEW - TAGGED" />
              )}
              {(product.handle?.toLowerCase().includes("quantum") || product.title?.toLowerCase().includes("quantum")) && (
                <AudioPlayer src="/audio/JVV%20MADE%20IT%20-%20CHE%20MELODIC%20TYPE%20BEAT%20-%20QUANTUM.mp3" label="PREVIEW - TAGGED" />
              )}
              <div className="space-y-3">
                <Button onClick={handleAdd} disabled={isLoading || !variant} size="lg" className="rounded-none h-14 px-8 bg-foreground text-background hover:bg-bone font-bold uppercase tracking-wider">
                  {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <><Plus className="w-5 h-5 mr-2" />Add to Cart</>}
                </Button>
                {/* Risk-reversal microcopy directly under the CTA */}
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                  Instant download · 100% royalty-free · Demo made with this exact kit
                </p>
              </div>
            </div>
          </div>
        )}
      </section>
      <Footer />
    </main>
  );
};

export default ProductDetail;
  
