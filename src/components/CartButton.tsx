import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCartStore } from "@/stores/cartStore";

export const CartButton = () => {
  const totalItems = useCartStore((s) => s.items.reduce((sum, i) => sum + i.quantity, 0));

  return (
    <Button
      asChild
      variant="outline"
      size="icon"
      className="relative rounded-none border-border bg-background hover:bg-foreground hover:text-background"
    >
      <Link to="/cart" aria-label="Cart">
        <ShoppingCart className="h-5 w-5" />
        {totalItems > 0 && (
          <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-none p-0 flex items-center justify-center text-xs bg-foreground text-background border-0">
            {totalItems}
          </Badge>
        )}
      </Link>
    </Button>
  );
};
