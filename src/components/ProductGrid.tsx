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
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <section id="kits" className="relative py-24 md:py-32">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.3em] text-neon-cyan mb-3">// 01 — Catalog</div>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter">
              The <span className="text-gradient">Arsenal</span>
            </h2>
          </div>
          <p className="text-muted-foreground max-w-md">
            Each kit is hand-crafted in the lab. Drag, drop, and start cooking.
          </p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-32">
            <Loader2 className="w-8 h-8 animate-spin text-neon-pink" />
          </div>
        ) : products.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border p-16 text-center glass">
            <h3 className="font-display text-2xl mb-2">No products found</h3>
            <p className="text-muted-foreground">
              Drop a kit in chat — tell us the name and price and it'll appear here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((p, i) => <ProductCard key={p.node.id} product={p} index={i} />)}
          </div>
        )}
      </div>
    </section>
  );
};
