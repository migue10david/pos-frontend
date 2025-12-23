import { ScrollArea } from "@/components/ui/scroll-area";
import ProductGrid from "@/components/products/ProductGrid";
import { Suspense } from "react";
import { Spinner } from "@/components/ui/spinner";
import CartArea from "@/components/products/CartArea";
import SearchBar from "@/components/products/SearchBar";
import { loadSearchParams } from "@/lib/SearchParams";

type Props = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default async function POSPage({ searchParams }: Props) {
  const { page } = await searchParams;
    const {name} = await loadSearchParams(searchParams);
  const pageNumber = page ? parseInt(page as string, 10) : 1;

  return (
    <div className="flex h-full flex-col md:flex-row overflow-hidden bg-[#F4F3EC]">
      <div className="flex-1 flex flex-col h-full p-4 gap-4 overflow-hidden">
        <div className="flex gap-4">
          <SearchBar/>
        </div>

        <ScrollArea className="flex-1">
          <Suspense fallback={<Spinner className="h-20 w-20 text-blue-500" />}>
            <ProductGrid pageNumber={pageNumber} filters={{name}} />
          </Suspense>
        </ScrollArea>
      </div>

      {/* Cart Area */}
      <CartArea />
    </div>
  );
}
