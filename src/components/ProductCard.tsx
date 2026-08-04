import { Link } from "react-router-dom";
import { Loader2, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ShopifyProduct } from "@/lib/shopify";
import { useCartStore } from "@/stores/cartStore";
import { toast } from "sonner";

export const ProductCard = ({ product, index = 0 }: { product: ShopifyProduct; index?: number }) => {
  const addItem = useCartStore((s) => s.addItem);
  const isLoading = useCartStore((s) => s.isLoading);
  const variant = product.node.variants.edges[0]?.node;
  const img = product.node.images.edges[0]?.node;
  const price = product.node.priceRange.minVariantPrice;

  const handleAdd = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!variant) return;
    await addItem({
      product,
      variantId: variant.id,
      variantTitle: variant.title,
      price: variant.price,
      quantity: 1,
      selectedOptions: variant.selectedOptions || [],
    });
    toast.success(`Added ${product.node.title}`, { position: "top-center" });
  };

  const num = String(index + 1).padStart(3, "0");

  return (
    <Link
      to={`/product/${product.node.handle}`}
      className="group relative block"
      data-reveal="up"
      style={{ "--rd": `${(index % 4) * 90}ms` } as React.CSSProperties}
    >
      <div className="relative border border-border bg-card transition-all duration-300 group-hover:border-foreground group-hover:-translate-y-1">
        <div className="relative aspect-square bg-secondary overflow-hidden grain">
          {img ? (
            <img
              src={img.url}
              alt={img.altText || product.node.title}
              loading="lazy"
              className="w-full h-full object-cover invert-img transition-all duration-700 group-hover:scale-110"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-muted-foreground font-mono text-xs">
              NO ARTWORK
            </div>
          )}
          <div className="absolute inset-0 scanlines opacity-30 pointer-events-none" />
          <div className="absolute top-0 left-0 px-3 py-1.5 bg-foreground text-background text-[10px] font-mono uppercase tracking-[0.2em]">
            /{num}
          </div>
          <div className="absolute top-0 right-0 px-3 py-1.5 border-l border-b border-border bg-background/70 backdrop-blur text-[10px] font-mono uppercase tracking-[0.2em]">
            {product.node.title.toUpperCase().includes("COSMOS") ? "DRUM KIT" : (product.node.title.toUpperCase().includes("NINE VICIOUS") || product.node.title.toUpperCase().includes("LELO") || product.node.title.toUpperCase().includes("CRYSTAL") || product.node.title.toUpperCase().includes("KEN CARSON") || product.node.title.toUpperCase().includes("XPERIMENT") || product.node.title.toUpperCase().includes("LAB") || product.node.title.toUpperCase().includes("PRETTIFUN") || product.node.title.toUpperCase().includes("DIAMOND") || product.node.title.toUpperCase().includes("CHE MELODIC") || product.node.title.toUpperCase().includes("QUANTUM") || product.node.title.toUpperCase().includes("OSAMASON") || product.node.title.toUpperCase().includes("TOP FLOOR") || product.node.title.toUpperCase().includes("GHOST") || product.node.title.toUpperCase().includes("LEX LUGER") || product.node.title.toUpperCase().includes("SOUTHSIDE")) ? "BEAT" : "ACCENT KIT"}
          </div>
        </div>

        <div className="p-3 md:p-5 space-y-2 md:space-y-3 border-t border-border">
          <h3 className="font-display font-bold text-base md:text-xl leading-tight uppercase">
            {product.node.title}
          </h3>
          <p className="hidden md:block text-sm text-muted-foreground line-clamp-2 min-h-[2.5rem]">
            {product.node.description || "Hard-hitting sounds built from scratch by JVVMADEIT. You won't find these on Splice."}
          </p>
          <div className="flex items-center justify-between pt-2 border-t border-border">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Price</div>
              <div className="font-display font-black text-lg md:text-2xl">
                {price.currencyCode === "USD" ? "$" : ""}{parseFloat(price.amount).toFixed(2)}
              </div>
            </div>
            <Button
              onClick={handleAdd}
              disabled={isLoading || !variant}
              size="icon"
              className="h-9 w-9 md:h-12 md:w-12 rounded-none bg-foreground text-background hover:bg-bone"
            >
              {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4 md:w-5 md:h-5" />}
            </Button>
          </div>
        </div>
      </div>
    </Link>
  );
};
