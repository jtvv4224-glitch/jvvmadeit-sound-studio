import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Loader2, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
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
    <main className="relative min-h-screen">
      <Navbar />
      <section className="container pt-32 pb-16">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-mono uppercase tracking-widest text-muted-foreground hover:text-foreground mb-8">
          <ArrowLeft className="w-4 h-4" /> Back
        </Link>

        {loading ? (
          <div className="flex items-center justify-center py-32"><Loader2 className="w-8 h-8 animate-spin text-neon-pink" /></div>
        ) : !product ? (
          <div className="text-center py-32"><h1 className="text-2xl font-display">Product not found</h1></div>
        ) : (
          <div className="grid md:grid-cols-2 gap-12">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-neon-pink/30 to-neon-cyan/30 blur-3xl rounded-full" />
              <div className="relative rounded-2xl overflow-hidden border border-border/60 glass">
                {img ? <img src={img.url} alt={img.altText || product.title} className="w-full h-auto" /> : <div className="aspect-square" />}
              </div>
            </div>
            <div className="space-y-6">
              <div className="font-mono text-xs uppercase tracking-[0.3em] text-neon-cyan">// Sound Kit</div>
              <h1 className="text-4xl md:text-6xl font-black tracking-tighter">{product.title}</h1>
              <div className="text-3xl font-display font-black text-gradient">
                {product.priceRange.minVariantPrice.currencyCode === "USD" ? "$" : ""}
                {parseFloat(product.priceRange.minVariantPrice.amount).toFixed(2)}
              </div>
              <p className="text-muted-foreground leading-relaxed text-lg">{product.description || "Premium sample pack."}</p>
              <Button onClick={handleAdd} disabled={isLoading || !variant} size="lg" className="rounded-full h-14 px-8 bg-gradient-to-r from-neon-pink via-neon-violet to-neon-cyan text-primary-foreground font-bold glow-pink">
                {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <><Plus className="w-5 h-5 mr-2" />Add to Cart</>}
              </Button>
            </div>
          </div>
        )}
      </section>
      <Footer />
    </main>
  );
};

export default ProductDetail;
