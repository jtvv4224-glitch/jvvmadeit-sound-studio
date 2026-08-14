import { Link } from "react-router-dom";
import { ShoppingCart, Minus, Plus, Trash2, ExternalLink, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/stores/cartStore";
import { useCartSync } from "@/hooks/useCartSync";
import { Seo } from "@/components/Seo";

const CartPage = () => {
  useCartSync();
  const { items, isLoading, isSyncing, updateQuantity, removeItem, getCheckoutUrl } = useCartStore();
  const totalItems = items.reduce((s, i) => s + i.quantity, 0);
  const totalPrice = items.reduce((s, i) => s + parseFloat(i.price.amount) * i.quantity, 0);

  const handleCheckout = () => {
    const url = getCheckoutUrl();
    if (url) {
      window.open(url, "_blank");
    }
  };

  return (
    <div className="min-h-screen bg-background pt-24 pb-16">
      <Seo
        title="Your Cart — JVVMADEIT"
        description="Review the drum kits and beats in your JVVMADEIT cart before checking out securely."
        path="/cart"
      />
      <div className="container">
        <div className="border-b border-border pb-6 mb-8" data-reveal="up">
          <h1 className="font-display text-5xl uppercase tracking-tight">Your Cart</h1>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground mt-2">
            {totalItems === 0 ? "/// EMPTY : 00 items" : `/// ${String(totalItems).padStart(2, "0")} items`}
          </p>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24" data-reveal="fade">
            <ShoppingCart className="h-16 w-16 text-muted-foreground mb-6" strokeWidth={1.5} />
            <p className="text-muted-foreground uppercase font-mono text-sm tracking-widest mb-6">
              Nothing added yet
            </p>
            <Button
              asChild
              className="bg-foreground text-background hover:bg-bone rounded-none font-bold uppercase tracking-wider"
              size="lg"
            >
              <Link to="/">Continue Shopping</Link>
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-3">
              {items.map((item, i) => (
                <div
                  key={item.variantId}
                  className="flex gap-4 p-4 border border-border bg-card"
                  data-reveal="up"
                  style={{ "--rd": `${Math.min(i, 6) * 70}ms` } as React.CSSProperties}
                >
                  <div className="w-20 h-20 overflow-hidden flex-shrink-0 bg-secondary">
                    {item.product.node.images?.edges?.[0]?.node && (
                      <img
                        src={item.product.node.images.edges[0].node.url}
                        alt={`${item.product.node.title} cover artwork`}
                        className="w-full h-full object-cover invert-img"
                      />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold truncate uppercase">{item.product.node.title}</h4>
                    <p className="text-xs text-muted-foreground font-mono uppercase tracking-wider">
                      {item.selectedOptions.map((o) => o.value).join(" • ")}
                    </p>
                    <p className="font-bold mt-1">
                      {item.price.currencyCode} {parseFloat(item.price.amount).toFixed(2)}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-2 flex-shrink-0">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6 rounded-none"
                      aria-label={`Remove ${item.product.node.title} from cart`}
                      onClick={() => removeItem(item.variantId)}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                    <div className="flex items-center gap-1">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-6 w-6 rounded-none"
                        aria-label={`Decrease quantity of ${item.product.node.title}`}
                        onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="w-6 text-center text-sm font-mono">{item.quantity}</span>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-6 w-6 rounded-none"
                        aria-label={`Increase quantity of ${item.product.node.title}`}
                        onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-1" data-reveal="right" style={{ "--rd": "150ms" } as React.CSSProperties}>
              <div className="border border-border bg-card p-6 sticky top-28">
                <h2 className="font-display text-2xl uppercase tracking-tight mb-6">Order Summary</h2>
                <div className="flex justify-between items-center mb-6">
                  <span className="text-xs uppercase tracking-[0.25em] font-mono text-muted-foreground">Total</span>
                  <span className="text-3xl font-display font-black">
                    {items[0]?.price.currencyCode || "$"} {totalPrice.toFixed(2)}
                  </span>
                </div>
                <Button
                  onClick={handleCheckout}
                  className="w-full bg-foreground text-background hover:bg-bone rounded-none font-bold uppercase tracking-wider"
                  size="lg"
                  disabled={items.length === 0 || isLoading || isSyncing}
                >
                  {isLoading || isSyncing ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <>
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Checkout
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;
 
