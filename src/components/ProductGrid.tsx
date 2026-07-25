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
        const data = await storefrontApiRequest(STOREFRONT_QUERY, { first: 20, query: "-product_type:Beat -tag:beat -tag:beats" });
        const all = data?.data?.products?.edges || [];
        const filtered = all.filter((p: ShopifyProduct) => {
          const t = p.node.title.toUpperCase();
          return !t.includes("NINE VICIOUS") && !t.includes("LELO") && !t.includes("CRYSTAL");
        });
        setProducts(filtered);
      } catch (e) { console.error(e); }
      finally { setLoading(false); }
    })();
  }, []);

  return (
    <section id="kits" className="relative py-12 md:py-32 grain">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 md:mb-16 pb-6 border-b border-border">
          <div data-reveal="left">
            <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-3">/// 01 : The Kits</div>
            <h2 className="text-4xl md:text-7xl font-black tracking-tighter uppercase">
              SOUND <span className="text-stroke">KITS</span>
            </h2>
          </div>
          <p className="text-muted-foreground max-w-md text-sm md:text-base" data-reveal="right" style={{ "--rd": "120ms" } as React.CSSProperties}>
            Small kits built to actually get used. Every sound was sourced, layered, and processed by JVVMADEIT, and none of it is sitting on Splice.
          </p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-32">
            <Loader2 className="w-6 h-6 animate-spin" />
          </div>
        ) : products.length === 0 ? (
          <div className="border border-dashed border-border p-16 text-center" data-reveal="fade">
            <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-4">/// No Products</div>
            <h3 className="font-display text-3xl mb-3 uppercase">Nothing here yet</h3>
            <p className="text-muted-foreground max-w-md mx-auto">
              Connect your Shopify store to start showing kits here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-5">
            {products.map((p, i) => <ProductCard key={p.node.id} product={p} index={i} />)}
          </div>
        )}
      </div>
    </section>
  );
};
