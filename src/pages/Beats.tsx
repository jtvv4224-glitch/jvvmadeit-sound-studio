import { useEffect, useMemo, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import { ShopifyProduct, STOREFRONT_QUERY, storefrontApiRequest } from "@/lib/shopify";
import { useCartSync } from "@/hooks/useCartSync";
import { Seo } from "@/components/Seo";
import { Loader2, ShieldCheck, Music2, Layers, ArrowUpDown, ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const licensePoints = [
  {
    icon: ShieldCheck,
    n: "01",
    title: "Clean license, every time",
    desc: "Every beat comes with a clear agreement, so you never get blindsided by a buried sample or a Content ID claim after you upload.",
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
    desc: "Every production here went through real decisions on sound selection, arrangement, and feel. If a beat felt like filler, it never made the page.",
  },
];

type SortKey = "newest" | "oldest" | "price-high" | "price-low" | "az";

const sortOptions: { key: SortKey; label: string }[] = [
  { key: "newest", label: "Date Added: New First" },
  { key: "oldest", label: "Date Added: Old First" },
  { key: "price-high", label: "Price: High to Low" },
  { key: "price-low", label: "Price: Low to High" },
  { key: "az", label: "Name: A to Z" },
];

const Beats = () => {
  useCartSync();
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState<SortKey>("newest");

  const sorted = useMemo(() => {
    const list = [...products];
    const price = (p: ShopifyProduct) => parseFloat(p.node.priceRange.minVariantPrice.amount);
    const time = (p: ShopifyProduct) => (p.node.createdAt ? new Date(p.node.createdAt).getTime() : 0);
    switch (sort) {
      case "price-high":
        return list.sort((a, b) => price(b) - price(a));
      case "price-low":
        return list.sort((a, b) => price(a) - price(b));
      case "oldest":
        return list.sort((a, b) => time(a) - time(b));
      case "az":
        return list.sort((a, b) => a.node.title.localeCompare(b.node.title));
      default:
        return list.sort((a, b) => time(b) - time(a));
    }
  }, [products, sort]);

  useEffect(() => {
    (async () => {
      try {
        const [tagged, byTitle] = await Promise.all([
          storefrontApiRequest(STOREFRONT_QUERY, {
            first: 50,
            query: "product_type:Beat OR tag:beat OR tag:beats",
          }),
          storefrontApiRequest(STOREFRONT_QUERY, {
            first: 50,
            query: "title:LELO* OR title:CRYSTAL* OR title:NINE*",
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
      <Seo
        title="Beats by JVVMADEIT — Type Beats &amp; Instrumentals"
        description="Buy tagged and untagged type beats by JVVMADEIT. Trap, rage and melodic instrumentals with a clean license on every purchase."
        path="/beats"
      />
      <Navbar />

      {/* Page header */}
      <section className="relative pt-24 pb-8 md:pt-40 md:pb-20 grain">
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 md:pb-10 border-b border-border">
            <div data-reveal="left">
              <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-3">
                /// 02 : The Beats
              </div>
              <h1 className="text-4xl md:text-7xl font-black tracking-tighter uppercase">
                <span className="text-stroke">Beats</span>
              </h1>
            </div>
            <p className="text-muted-foreground max-w-md text-sm md:text-base leading-relaxed" data-reveal="right" style={{ "--rd": "120ms" } as React.CSSProperties}>
              Productions from JVVMADEIT, mixed with your vocal in mind, and licensed clean so your release stays yours.
            </p>
          </div>
        </div>
      </section>

      {/* Beat grid */}
      <section className="relative py-10 md:py-28 grain">
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 md:mb-12">
            <div data-reveal="left">
              <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-2">
                /// Available Now
              </div>
              <h2 className="text-2xl md:text-4xl font-black tracking-tighter uppercase">
                The Catalog
              </h2>
            </div>
            <p className="text-muted-foreground text-sm max-w-xs" data-reveal="right" style={{ "--rd": "120ms" } as React.CSSProperties}>
              Buy outright or lease. Either way, it's yours the second you check out.
            </p>
          </div>

          {/* Sort toolbar */}
          <div
            className="flex flex-wrap items-center justify-between gap-3 mb-6 md:mb-10 pb-4 border-b border-border"
            data-reveal="up"
          >
            <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              /// {sorted.length} {sorted.length === 1 ? "Beat" : "Beats"}
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  aria-label="Sort beats"
                  className="group flex items-center gap-2 md:gap-3 border border-border bg-card px-3 py-2 md:px-4 md:py-2.5 font-mono text-[10px] uppercase tracking-[0.25em] transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
                >
                  <ArrowUpDown className="w-3 h-3" />
                  <span className="text-muted-foreground group-hover:text-background">Sort</span>
                  <span>{sortOptions.find((o) => o.key === sort)?.label}</span>
                  <ChevronDown className="w-3 h-3 transition-transform group-data-[state=open]:rotate-180" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="rounded-none min-w-[240px] border-border bg-background p-1"
              >
                <DropdownMenuRadioGroup value={sort} onValueChange={(v) => setSort(v as SortKey)}>
                  {sortOptions.map((o) => (
                    <DropdownMenuRadioItem
                      key={o.key}
                      value={o.key}
                      className="rounded-none cursor-pointer font-mono text-[10px] uppercase tracking-[0.2em] gap-2"
                    >
                      {o.label}
                    </DropdownMenuRadioItem>
                  ))}
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-32">
              <Loader2 className="w-6 h-6 animate-spin" />
            </div>
          ) : products.length === 0 ? (
            <div className="border border-dashed border-border p-16 text-center" data-reveal="fade">
              <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-4">
                /// No Beats Yet
              </div>
              <h3 className="font-display text-3xl mb-3 uppercase">Nothing dropped yet.</h3>
              <p className="text-muted-foreground max-w-md mx-auto text-sm leading-relaxed">
                Add products to Shopify with product type "Beat" or tag "beat" and they'll show up here.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-5">
              {products.map((p, i) => (
                <ProductCard key={p.node.id} product={p} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Trust signals : licensing & vocal-friendliness — moved to bottom */}
      <section className="relative border-t border-border grain">
        <div className="container">
          <div className="pt-10 md:pt-16 pb-6 md:pb-10" data-reveal="up">
            <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-3">
              /// The Fine Print, In Plain Language
            </div>
            <h2 className="text-2xl md:text-4xl font-black tracking-tighter uppercase">
              Clean license, every time
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-border">
            {licensePoints.map((pt, i) => (
              <div
                key={i}
                className="group p-5 md:p-8 border-b border-r border-border bg-card hover:bg-foreground hover:text-background transition-colors"
                data-reveal="up"
                style={{ "--rd": `${i * 90}ms` } as React.CSSProperties}
              >
                <div className="flex items-start justify-between mb-5 md:mb-8">
                  <pt.icon className="w-5 h-5" strokeWidth={1.5} />
                  <span className="font-mono text-[10px] uppercase tracking-[0.25em] opacity-50">/{pt.n}</span>
                </div>
                <h3 className="font-display font-black text-lg md:text-xl uppercase mb-2 md:mb-3 leading-tight">{pt.title}</h3>
                <p className="text-sm opacity-70 leading-relaxed">{pt.desc}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 py-8 md:py-12" data-reveal="up">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              /// Every beat ships with a clean license
            </p>
            <p className="text-muted-foreground text-xs max-w-sm md:text-right leading-relaxed">
              Each purchase comes with a licensing agreement written in plain language, so none of the risk lands on you.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Beats;
