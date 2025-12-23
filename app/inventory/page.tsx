import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getProducts } from "@/lib/actions/productActions";
import { CreateProductDialog } from "@/components/inventory/CreateProductDialog";
import { PaginationWithLinks } from "@/components/shared/pagination-with-links";
import InventoryTable from "@/components/inventory/InventoryTable";
import { loadSearchParams } from "@/lib/SearchParams";
import SearchBar from "@/components/products/SearchBar";

type Props = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default async function InventoryPage({ searchParams }: Props) {
  const { page } = await searchParams;
  const {name} = await loadSearchParams(searchParams);
  const pageNumber = page ? parseInt(page as string, 10) : 1;
  const { products, total, limit } = await getProducts({
    page: pageNumber,
    limit: 10,
    filters: {name}
  });

  return (
    <div className="bg-[#F4F3EC] min-h-screen">
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Inventario</h1>
          <p className="text-muted-foreground">
            Gestiona tus productos, precios y existencias.
          </p>
        </div>
        <CreateProductDialog />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Productos</CardTitle>
          <SearchBar/>
        </CardHeader>
        <CardContent>
        <InventoryTable products={products} />
        </CardContent>
      </Card>
      <div className="mt-auto">
        <PaginationWithLinks
            page={pageNumber}
            pageSize={limit}
            totalCount={total}
          />

      </div>
    </div>
    </div>
  );
}
