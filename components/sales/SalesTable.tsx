
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Order } from "@/lib/types/modelTypes";

import { format } from "date-fns";
import OrdersActions from "./OrdersActions";

type Props = {
  orders: Order[];
};

const SalesTable = ({ orders }: Props) => {
  return (
    <div className="rounded-xl border border-muted bg-white shadow-sm">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/40 hover:bg-muted/40">
            <TableHead className="font-semibold text-muted-foreground">
              ID
            </TableHead>
            <TableHead className="font-semibold text-muted-foreground">
              Hora
            </TableHead>
            <TableHead className="font-semibold text-muted-foreground">
              Metodo
            </TableHead>
            <TableHead className="font-semibold text-muted-foreground">
              Estado
            </TableHead>
            <TableHead className="font-semibold text-muted-foreground">
              Stock
            </TableHead>
            <TableHead className="text-right font-semibold text-muted-foreground">
              Acciones
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {orders.map((order) => {
            return (
              <TableRow
                key={order.id}
                className="hover:bg-muted/20 transition-colors"
              >
                <TableCell className="font-medium text-gray-800">
                  {order.id}
                </TableCell>

                <TableCell className="text-gray-700">
                  {format(new Date(order.createdAt), "HH:mm")}
                </TableCell>

                <TableCell>{order.payMethod}</TableCell>

                <TableCell className="font-mono text-xs text-muted-foreground">
                  {order.status}
                </TableCell>

                <TableCell className="font-mono text-xs text-muted-foreground">
                  {order.total}
                </TableCell>

                {/* Acciones */}
                <TableCell className="text-right">
                  {order.status !== "CONFIRMED" && (
                    <OrdersActions orderId={order.id} />
                  )}
                </TableCell>
              </TableRow>
            );
          })}

          {orders.length === 0 && (
            <TableRow>
              <TableCell
                colSpan={5}
                className="h-32 text-center text-muted-foreground"
              >
                No se encontraron ordenes.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default SalesTable;
