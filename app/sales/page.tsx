import { Card, CardContent } from "@/components/ui/card";
import { getOrders } from "@/lib/actions/ordersAction";
import SalesTable from "@/components/sales/SalesTable";
import { loadSearchParams } from "@/lib/SearchParams";
import { PaginationWithLinks } from "@/components/shared/pagination-with-links";
import CalendarFilter from "@/components/sales/CalendarFilter";

type Props = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

const SalesPage = async ({ searchParams }: Props) => {
  const { page } = await searchParams;
  const { createdAt } = await loadSearchParams(searchParams);
  const pageNumber = page ? parseInt(page as string, 10) : 1;
  const { orders, total, limit } = await getOrders({
    page: pageNumber,
    limit: 20,
    filters: { createdAt },
  });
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
          <CalendarFilter />
        </div>

        <Card>
          <CardContent>
            <SalesTable orders={orders} />
            <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2">
              <PaginationWithLinks
                page={pageNumber}
                pageSize={limit}
                totalCount={total}
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SalesPage;
