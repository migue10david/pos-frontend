import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CalendarIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { getOrders } from "@/lib/actions/ordersAction";

import SalesTable from "@/components/sales/SalesTable";

const SalesPage = async () => {
  const orders = await getOrders();
  return (
    <div className="bg-[#F4F3EC] min-h-screen">
      <div className="p-8 space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Historial de Ventas
            </h1>
            <p className="text-muted-foreground">
              Revisa tus transacciones y métricas de rendimiento.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant={"outline"}
                  className={cn("w-60 justify-start text-left font-normal")}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  <span>Seleccionar fecha</span>
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="end">
                <Calendar mode="single" initialFocus />
              </PopoverContent>
            </Popover>
            <Button variant="outline">Ver Todo</Button>
          </div>
        </div>

        <Card>
          <CardContent>
            <SalesTable orders={orders} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SalesPage;
