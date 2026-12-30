import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Loader2, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AudioPlayer } from "@/components/AudioPlayer";
import { PRODUCT_BY_HANDLE_QUERY, storefrontApiRequest } from "@/lib/shopify";
import { useCartStore } from "@/stores/cartStore";
import { Seo } from "@/components/Seo";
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
      {product && (
        <Seo
          title={`${product.title} — JVVMADEIT`.slice(0, 60)}
          description={(product.description || `${product.title} by JVVMADEIT. Built from scratch, mixed and mastered to 32-bit wav.`).slice(0, 155)}
          path={`/product/${product.handle}`}
          image={img?.url}
          jsonLd={{
            "@context": "https://schema.org",
            "@type": "Product",
            name: product.title,
            image: img?.url ? [img.url] : undefined,
            description: product.description || `${product.title} by JVVMADEIT.`,
            brand: { "@type": "Brand", name: "JVVMADEIT" },
            offers: {
              "@type": "Offer",
              price: parseFloat(product.priceRange.minVariantPrice.amount).toFixed(2),
              priceCurrency: product.priceRange.minVariantPrice.currencyCode,
              url: `https://jvvmadeitstash.com/product/${product.handle}`,
              availability: "https://schema.org/InStock",
            },
          }}
        />
      )}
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
                {img ? <img src={img.url} alt={img.altText || `${product.title} cover artwork by JVVMADEIT`} className="w-full h-auto invert-img" /> : <div className="aspect-square bg-secondary" />}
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
              {(product.handle?.toLowerCase().includes("cosmos") || product.title?.toLowerCase().includes("cosmos")) && (
                <AudioPlayer src="/audio/neon.mp3" label="NEON - MADE WITH THIS KIT" />
              )}
              {(product.handle?.toLowerCase().includes("nine-vicious") || product.title?.toLowerCase().includes("nine vicious")) && (
                <AudioPlayer src="/audio/nine-vicious-why.mp3" label="PREVIEW - TAGGED" />
              )}
              {(product.handle?.toLowerCase().includes("crystal") || product.title?.toLowerCase().includes("crystal")) && (
                <AudioPlayer src="/audio/lelo-crystal.mp3" label="PREVIEW - TAGGED" />
              )}
              {(product.handle?.toLowerCase().includes("top-floor") || product.title?.toLowerCase().includes("top floor")) && (
                <AudioPlayer src="/audio/top-floor.mp3" label="PREVIEW - TAGGED" />
              )}
              {(product.handle?.toLowerCase().includes("oasis") || product.title?.toLowerCase().includes("oasis")) && (
                <AudioPlayer src="/audio/oasis-sunset.mp3" label="SUNSET - MADE WITH THIS KIT" />
              )}
              {((product.handle?.toLowerCase().includes("ken-carson") || product.handle?.toLowerCase().includes("xperiment") || product.handle?.toLowerCase().includes("lab") || product.title?.toLowerCase().includes("ken carson") || product.title?.toLowerCase().includes("xperiment") || product.title?.toLowerCase().includes("lab")) && !product.handle?.toLowerCase().includes("vanished") && !product.title?.toLowerCase().includes("vanished")) && (
                <AudioPlayer src="/audio/ken-carson-lab.mp3" label="PREVIEW - TAGGED" />
              )}
              {(product.handle?.toLowerCase().includes("vanished") || product.title?.toLowerCase().includes("vanished")) && (
                <AudioPlayer src="/audio/vanished.mp3" label="PREVIEW - TAGGED" />
              )}
              {(product.handle?.toLowerCase().includes("quantum") || product.title?.toLowerCase().includes("quantum")) && (
                <AudioPlayer src="/audio/quantum.mp3" label="PREVIEW - TAGGED" />
              )}
              {(product.handle?.toLowerCase().includes("diamond") || product.handle?.toLowerCase().includes("prettifun") || product.title?.toLowerCase().includes("diamond") || product.title?.toLowerCase().includes("prettifun")) && (
                <AudioPlayer src="/audio/diamond.mp3" label="PREVIEW - TAGGED" />
              )}
              {(product.handle?.toLowerCase().includes("ghost") || product.handle?.toLowerCase().includes("lex-luger") || product.title?.toLowerCase().includes("ghost") || product.title?.toLowerCase().includes("lex luger")) && (
                <AudioPlayer src="/audio/ghost.mp3" label="PREVIEW - TAGGED" />
              )}
              {(product.handle?.toLowerCase().includes("coast") || product.handle?.toLowerCase().includes("slayrrex") || product.title?.toLowerCase().includes("coast") || product.title?.toLowerCase().includes("slayrrex")) && (
                <AudioPlayer src="/audio/coast.mp3" label="PREVIEW - TAGGED" />
              )}
              {((product.handle?.toLowerCase().includes("victory") || product.handle?.toLowerCase().includes("metro-boomin") || product.handle?.toLowerCase().includes("metro boomin") || product.title?.toLowerCase().includes("victory") || product.title?.toLowerCase().includes("metro-boomin") || product.title?.toLowerCase().includes("metro boomin")) && !product.handle?.toLowerCase().includes("midi") && !product.title?.toLowerCase().includes("midi")) && (
                <AudioPlayer src="/audio/victory.mp3" label="PREVIEW - TAGGED" />
              )}
              {(product.handle?.toLowerCase().includes("sunrise") || product.title?.toLowerCase().includes("sunrise")) && (
                <AudioPlayer src="/audio/sunrise.mp3" label="PREVIEW - TAGGED" />
              )}
              {(product.handle?.toLowerCase().includes("constellation") || product.title?.toLowerCase().includes("constellation")) && (
                <AudioPlayer src="/audio/constellation.mp3" label="PREVIEW - TAGGED" />
              )}
              {(product.handle?.toLowerCase().includes("l-ete") || product.handle?.toLowerCase().includes("lete") || product.handle?.toLowerCase().includes("chasethemoney") || product.title?.toLowerCase().includes("l'été") || product.title?.toLowerCase().includes("l'ete") || product.title?.toLowerCase().includes("chasethemoney")) && (
                <AudioPlayer src="/audio/lete.mp3" label="PREVIEW - TAGGED" />
              )}
              {(product.handle?.toLowerCase().includes("tempo") || product.handle?.toLowerCase().includes("lil-tecca") || product.title?.toLowerCase().includes("tempo") || product.title?.toLowerCase().includes("lil tecca")) && (
                <AudioPlayer src="/audio/tempo.mp3" label="PREVIEW - TAGGED" />
              )}
              {(product.handle?.toLowerCase().includes("club") || product.handle?.toLowerCase().includes("xaviersobased") || product.title?.toLowerCase().includes("club") || product.title?.toLowerCase().includes("xaviersobased")) && (
                <AudioPlayer src="/audio/club.mp3" label="PREVIEW - TAGGED" />
              )}
              {(product.handle?.toLowerCase().includes("pixel") || product.title?.toLowerCase().includes("pixel")) && (
                <AudioPlayer src="/audio/pixel.mp3" label="PREVIEW - TAGGED" />
              )}
              {(product.handle?.toLowerCase().includes("alps") || product.title?.toLowerCase().includes("alps")) && (
                <AudioPlayer src="/audio/alps.mp3" label="PREVIEW - TAGGED" />
              )}
              {(product.handle?.toLowerCase().includes("palms") || product.title?.toLowerCase().includes("palms")) && (
                <AudioPlayer src="/audio/palms.mp3" label="PREVIEW - TAGGED" />
              )}
              {(((product.handle?.toLowerCase().includes("slayr") || product.title?.toLowerCase().includes("slayr")) && !product.handle?.toLowerCase().includes("coast") && !product.title?.toLowerCase().includes("coast")) || product.handle?.toLowerCase().includes("truth") || product.title?.toLowerCase().includes("truth")) && (
                <AudioPlayer src="/audio/truth.mp3" label="PREVIEW - TAGGED" />
              )}
              {(product.handle?.toLowerCase().includes("star") || product.title?.toLowerCase().includes("star")) && (
                <AudioPlayer src="/audio/star.mp3" label="PREVIEW - TAGGED" />
              )}
              {((product.handle?.toLowerCase().includes("midi") && product.handle?.toLowerCase().includes("victory")) || (product.title?.toLowerCase().includes("midi") && product.title?.toLowerCase().includes("victory"))) && (
                <AudioPlayer src="/audio/drums-example.mp3" label="EXAMPLE" />
              )}
              {(product.handle?.toLowerCase().includes("liar") || product.title?.toLowerCase().includes("liar")) && (
                <AudioPlayer src="/audio/liar.mp3" label="PREVIEW - TAGGED" />
              )}
              {(product.handle?.toLowerCase().includes("geeked") || product.title?.toLowerCase().includes("geeked")) && (
                <AudioPlayer src="/audio/geeked.mp3" label="PREVIEW - TAGGED" />
              )}
              {(product.handle?.toLowerCase().includes("protect") || product.title?.toLowerCase().includes("protect")) && (
                <AudioPlayer src="/audio/protect.mp3" label="PREVIEW - TAGGED" />
              )}
              {(product.handle?.toLowerCase().includes("myriad") || product.title?.toLowerCase().includes("myriad")) && (
                <AudioPlayer src="/audio/myriad.mp3" label="PREVIEW - TAGGED" />
              )}
              <Button onClick={handleAdd} disabled={isLoading || !variant} size="lg" className="rounded-none h-14 px-8 bg-foreground text-background hover:bg-bone font-bold uppercase tracking-wider">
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
 
