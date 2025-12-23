import { AlertCircle, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Product } from "@/lib/types/modelTypes";
import clsx from "clsx";
import InventoryActions from "./InventoryActions";
import AddStock from "./AddStock";

type Props = {
  products: Product[];
};

const InventoryTable = ({ products }: Props) => {
  return (
    <div className="rounded-xl border border-muted bg-white shadow-sm">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/40 hover:bg-muted/40">
            <TableHead className="font-semibold text-muted-foreground">
              Nombre
            </TableHead>
            <TableHead className="font-semibold text-muted-foreground">
              Precio
            </TableHead>
            <TableHead className="font-semibold text-muted-foreground">
              Stock
            </TableHead>
            <TableHead className="font-semibold text-muted-foreground">
              Código
            </TableHead>
            <TableHead className="text-right font-semibold text-muted-foreground">
              Acciones
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {products.map((product) => {
            const lowStock = product.stock < 5;

            return (
              <TableRow
                key={product.id}
                className="hover:bg-muted/20 transition-colors"
              >
                {/* Nombre */}
                <TableCell className="font-medium text-gray-800">
                  {product.name}
                </TableCell>

                {/* Precio */}
                <TableCell className="text-gray-700">
                  ${product.price.toFixed(2)}
                </TableCell>

                {/* Stock */}
                <TableCell>
                  <div
                    className={clsx(
                      "inline-flex items-center gap-2 rounded-md px-2 py-1 text-sm font-medium",
                      lowStock
                        ? "bg-destructive/10 text-destructive"
                        : "bg-emerald-100/60 text-emerald-700"
                    )}
                  >
                    {product.stock}
                    {lowStock && <AlertCircle className="h-4 w-4" />}
                  </div>
                </TableCell>

                {/* Código */}
                <TableCell className="font-mono text-xs text-muted-foreground">
                  {product.code || "-"}
                </TableCell>

                {/* Acciones */}
                <TableCell className="text-right">
                  <div className="flex justify-end gap-1">
                   <InventoryActions productId={product.id} />
                   <AddStock productId={product.id} />
                  </div>
                </TableCell>
              </TableRow>
            );
          })}

          {products.length === 0 && (
            <TableRow>
              <TableCell
                colSpan={5}
                className="h-32 text-center text-muted-foreground"
              >
                No se encontraron productos.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default InventoryTable;
