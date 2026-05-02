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

  return (
    <Link
      to={`/product/${product.node.handle}`}
      className="group relative block animate-fade-up"
      style={{ animationDelay: `${index * 80}ms`, opacity: 0 }}
    >
      <div className="relative rounded-2xl overflow-hidden border border-border/60 glass transition-all duration-500 group-hover:border-neon-pink/60 group-hover:-translate-y-1 group-hover:shadow-[0_30px_60px_-20px_hsl(var(--neon-pink)/0.5)]">
        <div className="relative aspect-square bg-gradient-to-br from-secondary to-card overflow-hidden">
          {img ? (
            <img
              src={img.url}
              alt={img.altText || product.node.title}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-muted-foreground font-mono text-xs">
              NO ARTWORK
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/20 to-transparent opacity-60" />
          <div className="absolute top-3 left-3 px-3 py-1 rounded-full glass border border-neon-cyan/40 text-xs font-mono uppercase tracking-widest">
            Kit
          </div>
        </div>

        <div className="p-5 space-y-3">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display font-bold text-lg leading-tight group-hover:text-gradient transition-colors">
              {product.node.title}
            </h3>
          </div>
          <p className="text-sm text-muted-foreground line-clamp-2 min-h-[2.5rem]">
            {product.node.description || "Premium sample pack."}
          </p>
          <div className="flex items-center justify-between pt-2">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Price</div>
              <div className="font-display font-black text-2xl text-gradient">
                {price.currencyCode === "USD" ? "$" : ""}{parseFloat(price.amount).toFixed(2)}
              </div>
            </div>
            <Button
              onClick={handleAdd}
              disabled={isLoading || !variant}
              size="icon"
              className="rounded-full h-12 w-12 bg-gradient-to-br from-neon-pink to-neon-violet hover:opacity-90 text-primary-foreground glow-pink"
            >
              {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-5 h-5" />}
            </Button>
          </div>
        </div>
      </div>
    </Link>
  );
};
