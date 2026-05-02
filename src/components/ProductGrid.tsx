import { useEffect, useState } from "react";
import { ShopifyProduct, STOREFRONT_QUERY, storefrontApiRequest } from "@/lib/shopify";
import { ProductCard } from "./ProductCard";
import { Loader2 } from "lucide-react";

export const ProductGrid = () => {
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const data = await storefrontApiRequest(STOREFRONT_QUERY, { first: 20, query: null });
        setProducts(data?.data?.products?.edges || []);
      } catch (e) { console.error(e); }
      finally { setLoading(false); }
    })();
  }, []);

  return (
    <section id="kits" className="relative py-24 md:py-32 grain">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 pb-6 border-b border-border">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-3">/// 01 — Catalog</div>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase">
              The <span className="text-stroke">Arsenal</span>
            </h2>
          </div>
          <p className="text-muted-foreground max-w-md text-sm md:text-base">
            Each kit hand-crafted in the lab. Drag, drop, cook up something nasty.
          </p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-32">
            <Loader2 className="w-6 h-6 animate-spin" />
          </div>
        ) : products.length === 0 ? (
          <div className="border border-dashed border-border p-16 text-center">
            <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-4">/// EMPTY RACK</div>
            <h3 className="font-display text-3xl mb-3 uppercase">No kits dropped yet</h3>
            <p className="text-muted-foreground max-w-md mx-auto">
              Drop a kit in chat — tell us the name and price and it'll appear here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {products.map((p, i) => <ProductCard key={p.node.id} product={p} index={i} />)}
          </div>
        )}
      </div>
    </section>
  );
};
