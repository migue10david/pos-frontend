import { DollarSign } from "lucide-react";
import { Button } from "../ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "../ui/card";
import { getOrders } from "@/lib/actions/ordersAction";
import { loadSearchParams } from "@/lib/SearchParams";

type Props = {
  page: number
  createdAt: string;
};

const RecentSales = async ({ page, createdAt }: Props) => {

  const pageNumber = page ? page : 1;
  const { orders } = await getOrders({
    page: pageNumber,
    limit: 5,
    filters: { createdAt },
  });
  const filteredOrders = orders.filter((order) => order.status === "CONFIRMED");
  const lastFiveConfirmed = filteredOrders.slice(-5);

  return (
    <Card className="col-span-4 border-muted/60 shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg font-bold">Ventas Recientes</CardTitle>
        <Button
          variant="ghost"
          size="sm"
          className="text-primary text-xs font-bold"
        >
          Ver todas
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {lastFiveConfirmed.map((order) => (
            <div key={order.id} className="flex items-center gap-4 group">
              <div className="h-10 w-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                <DollarSign className="h-5 w-5 text-muted-foreground group-hover:text-primary" />
              </div>
              <div className="flex flex-col flex-1">
                <p className="text-sm font-bold leading-none">
                  {order.payMethod}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {new Date(order.createdAt).toLocaleDateString()}
                </p>
              </div>
              <div className="text-sm font-black text-right">
                +${order.total.toFixed(2)}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default RecentSales;
