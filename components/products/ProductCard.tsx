"use client";
import { Card } from "@/components/ui/card";
import { Product } from "@/lib/types/modelTypes";
import { AlertCircle, Package, ShoppingCart, Plus } from "lucide-react";
import { Badge } from "../ui/badge";
import { useCartStore } from "@/store/cartStore";
import { Button } from "../ui/button";

type ProductProps = {
  product: Product;
};

export function ProductCard({ product }: ProductProps) {
  const isAvailable = product.stock > 0;
  const { addToCart } = useCartStore((state) => state);

  return (
    <Card className="group relative flex flex-col h-full overflow-hidden rounded-2xl border-muted/60 bg-card transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1">
      <div className="p-5 flex flex-col grow">
        
        {/* Header: Badge de Stock */}
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center text-[10px] uppercase tracking-wider font-bold text-muted-foreground/80 bg-muted/50 px-2 py-1 rounded-md">
            <Package className="h-3 w-3 mr-1" />
            <span className="font-mono">{product.code}</span>
          </div>
          {isAvailable ? (
            <Badge
              variant="secondary"
              className="bg-emerald-500/10 text-emerald-600 border-none hover:bg-emerald-500/20 transition-colors"
            >
              {product.stock} unidades
            </Badge>
          ) : (
            <Badge variant="destructive" className="animate-pulse shadow-sm">
              <AlertCircle className="h-3 w-3 mr-1" />
              Sin stock
            </Badge>
          )}
        </div>

        {/* Cuerpo: Nombre */}
        <div className="mb-6">
          <h3 className="font-bold text-lg leading-tight text-foreground group-hover:text-primary transition-colors line-clamp-2">
            {product.name}
          </h3>
        </div>

        {/* Footer: Precio y Botón */}
        <div className="mt-auto pt-4 flex items-center justify-between border-t border-border/40">
          <div className="flex flex-col">
            <span className="text-xs text-muted-foreground font-medium uppercase tracking-tighter">Precio</span>
            <span className="text-2xl font-black text-foreground">
              <span className="text-sm font-normal mr-0.5">$</span>
              {product.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </span>
          </div>

          <Button
            disabled={!isAvailable}
            onClick={() => addToCart(product)}
            className="relative group/btn h-12 w-12 sm:w-auto sm:px-6 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-300 shadow-lg shadow-primary/20 overflow-hidden"
          >
            <span className="hidden sm:inline-block font-bold tracking-tight transition-transform duration-300 group-hover/btn:-translate-x-8 opacity-100 group-hover/btn:opacity-0">
              Agregar
            </span>
            <div className="absolute inset-0 flex items-center justify-center transition-all duration-300 translate-x-12 opacity-0 group-hover/btn:translate-x-0 group-hover/btn:opacity-100">
              <Plus className="size-5 stroke-[3]" />
            </div>
            <ShoppingCart className="sm:hidden size-5" />
          </Button>
        </div>
      </div>
    </Card>
  );
}