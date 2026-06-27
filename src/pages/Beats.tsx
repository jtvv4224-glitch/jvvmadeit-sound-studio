import { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import { ShopifyProduct, STOREFRONT_QUERY, storefrontApiRequest } from "@/lib/shopify";
import { useCartSync } from "@/hooks/useCartSync";
import { Loader2, ShieldCheck, Music2, Layers } from "lucide-react";

const licensePoints = [
  {
    icon: ShieldCheck,
    n: "01",
    title: "Clean license, every time",
    desc: "Every beat comes with a clear agreement. No buried samples, no Content ID claims waiting to hit after you upload.",
  },
  {
    icon: Music2,
    n: "02",
    title: "Mixed with your vocal in mind",
    desc: "Arrangements with space built in, so your voice sits in the pocket instead of fighting the track.",
  },
  {
    icon: Layers,
    n: "03",
    title: "Made, not mass-produced",
    desc: "Every production here went through real decisions: sound selection, arrangement, feel. Nothing is filler.",
  },
];

const Beats = () => {
  useCartSync();
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const [tagged, byTitle] = await Promise.all([
          storefrontApiRequest(STOREFRONT_QUERY, {
            first: 50,
            query: "product_type:Beat OR tag:beat OR tag:beats",
          }),
          storefrontApiRequest(STOREFRONT_QUERY, {
            first: 10,
            query: "title:*LELO* OR title:*CRYSTAL* OR title:*NINE VICIOUS*",
          }),
        ]);
        const a = tagged?.data?.products?.edges || [];
        const b = byTitle?.data?.products?.edges || [];
        const map = new Map<string, ShopifyProduct>();
        [...a, ...b].forEach((p) => map.set(p.node.id, p));
        setProducts(Array.from(map.values()));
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

      {/* Page header */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 grain">
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-border">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-3">
                /// 02 : The Beats
              </div>
              <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase">
                Find Your <span className="text-stroke">Sound.</span>
              </h1>
            </div>
            <p className="text-muted-foreground max-w-md text-sm md:text-base leading-relaxed">
              Productions from JVVMADEIT, mixed with your vocal in mind, and licensed clean so your release stays yours.
            </p>
          </div>
        </div>
      </section>

      {/* Trust signals : licensing & vocal-friendliness */}
      <section className="relative border-b border-border grain">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-border">
            {licensePoints.map((pt, i) => (
              <div
                key={i}
                className="group p-8 border-b border-r border-border bg-card hover:bg-foreground hover:text-background transition-colors"
              >
                <div className="flex items-start justify-between mb-8">
                  <pt.icon className="w-5 h-5" strokeWidth={1.5} />
                  <span className="font-mono text-[10px] uppercase tracking-[0.25em] opacity-50">/{pt.n}</span>
                </div>
                <h3 className="font-display font-black text-xl uppercase mb-3 leading-tight">{pt.title}</h3>
                <p className="text-sm opacity-70 leading-relaxed">{pt.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Beat grid */}
      <section className="relative py-20 md:py-28 grain">
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-2">
                /// Available Now
              </div>
              <h2 className="text-3xl md:text-4xl font-black tracking-tighter uppercase">
                The Catalog
              </h2>
            </div>
            <p className="text-muted-foreground text-sm max-w-xs">
              Buy outright or lease. Either way, yours the second you check out.
            </p>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-32">
              <Loader2 className="w-6 h-6 animate-spin" />
            </div>
          ) : products.length === 0 ? (
            <div className="border border-dashed border-border p-16 text-center">
              <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-4">
                /// No Beats Yet
              </div>
              <h3 className="font-display text-3xl mb-3 uppercase">Nothing dropped yet.</h3>
              <p className="text-muted-foreground max-w-md mx-auto text-sm leading-relaxed">
                Add products to Shopify with product type "Beat" or tag "beat" and they'll show up here.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {products.map((p, i) => (
                <ProductCard key={p.node.id} product={p} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Bottom reassurance strip */}
      <section className="relative border-t border-border py-12 grain">
        <div className="container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              /// Every beat. Clean license. No surprises after upload.
            </p>
            <p className="text-muted-foreground text-xs max-w-sm text-right leading-relaxed">
              Every purchase comes with a clear licensing agreement. No fine print that puts the risk on you.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Beats;
