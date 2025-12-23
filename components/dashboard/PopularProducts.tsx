import { getPopularProductsOfMonth } from "@/lib/actions/ordersAction";
import { Card, CardHeader, CardTitle, CardContent } from "../ui/card";

const PopularProducts = async () => {
  const data = await getPopularProductsOfMonth();
  return (
    <Card className="col-span-3 border-muted/60 shadow-sm">
      <CardHeader className="flex flex-row items-center">
        <CardTitle className="text-lg font-bold">Productos Populares del Mes</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-8">
          {data.map((dat) => (
            <div key={dat.product.id} className="flex items-center gap-4 group">
          <div className="flex flex-col flex-1">
            <p className="text-sm font-bold leading-none">{dat.product.name}</p>
            <p className="text-xs text-muted-foreground mt-1">
              {dat.product.code}
            </p>
          </div>
          <div className="text-sm font-black text-right">
            {dat.quantity}
          </div>
        </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default PopularProducts;
