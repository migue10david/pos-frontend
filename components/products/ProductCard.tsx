"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Product } from "@/lib/types/modelTypes";
import { AlertCircle, Package } from "lucide-react";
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
    <Card className="group flex flex-col h-full overflow-hidden rounded-xl border border-border shadow-sm transition-all duration-200 hover:shadow-md hover:-translate-y-0.5">
      <div className="p-4 flex flex-col flex-grow">
        {/* Nombre del producto */}
        <div className="flex flex-row justify-between">
          <h3 className="font-semibold text-foreground line-clamp-2 mb-2 group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          <div>
            {isAvailable ? (
              <Badge
                variant="outline"
                className="bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100"
              >
                {product.stock} en stock
              </Badge>
            ) : (
              <Badge variant="destructive" className="flex items-center gap-1">
                <AlertCircle className="h-3 w-3" />
                Agotado
              </Badge>
            )}
          </div>
        </div>

        {/* Código del producto */}
        <div className="flex items-center text-xs text-muted-foreground mb-3">
          <Package className="h-3 w-3 mr-1 opacity-70" />
          <span className="font-mono">{product.code}</span>
        </div>

        {/* Precio */}
        <div className="mt-auto">

          <Button
            onClick={() => addToCart(product)}
            className="w-full relative bg-[#4b48ff] text-white font-medium text-[17px] px-4 py-[0.35em] pl-5 h-[2.8em] rounded-[0.9em] flex items-center overflow-hidden cursor-pointer shadow-[inset_0_0_1.6em_-0.6em_#714da6] group"
          >
            <span className="mr-10">{product.price.toFixed(2)}</span>
            <div className="absolute right-[0.3em] bg-white h-[2.2em] w-[2.2em] rounded-[0.7em] flex items-center justify-center transition-all duration-300 group-hover:w-[calc(100%-0.6em)] shadow-[0.1em_0.1em_0.6em_0.2em_#7b52b9] active:scale-95">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                width="24"
                height="24"
                className="w-[1.1em] transition-transform duration-300 text-[#7b52b9] group-hover:translate-x-[0.1em]"
              >
                <path fill="none" d="M0 0h24v24H0z"></path>
                <path
                  fill="currentColor"
                  d="M16.172 11l-5.364-5.364 1.414-1.414L20 12l-7.778 7.778-1.414-1.414L16.172 13H4v-2z"
                ></path>
              </svg>
            </div>
          </Button>
        </div>
      </div>
    </Card>
  );
}
