import { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import { ShopifyProduct, STOREFRONT_QUERY, storefrontApiRequest } from "@/lib/shopify";
import { useCartSync } from "@/hooks/useCartSync";
import { Loader2 } from "lucide-react";

const Beats = () => {
  useCartSync();
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const data = await storefrontApiRequest(STOREFRONT_QUERY, {
          first: 50,
          query: "product_type:Beat OR tag:beat OR tag:beats",
        });
        setProducts(data?.data?.products?.edges || []);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <main className="relative min-h-screen grain-fixed">
      <Navbar />
      <section className="relative pt-32 pb-24 md:pt-40 md:pb-32 grain">
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 pb-6 border-b border-border">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-3">
                /// 02 — The Beats
              </div>
              <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase">
                Buy <span className="text-stroke">Beats.</span>
              </h1>
            </div>
            <p className="text-muted-foreground max-w-md text-sm md:text-base">
              Original productions from JVVMADEIT. Lease or buy outright — checkout instantly, then make it yours.
            </p>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-32">
              <Loader2 className="w-6 h-6 animate-spin" />
            </div>
          ) : products.length === 0 ? (
            <div className="border border-dashed border-border p-16 text-center">
              <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-4">/// No Beats</div>
              <h3 className="font-display text-3xl mb-3 uppercase">Nothing here yet</h3>
              <p className="text-muted-foreground max-w-md mx-auto">
                Add products to Shopify with product type "Beat" or tag "beat" and they'll appear here.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {products.map((p, i) => <ProductCard key={p.node.id} product={p} index={i} />)}
            </div>
          )}
        </div>
      </section>
      <Footer />
    </main>
  );
};

export default Beats;
