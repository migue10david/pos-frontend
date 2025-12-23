import { Filter, getProducts } from '@/lib/actions/productActions';
import { ProductCard } from './ProductCard';
import { Suspense } from 'react';
import ProductSkeleton from './ProductSkeleton';
import { PaginationWithLinks } from '../shared/pagination-with-links';

type Props = {
  pageNumber: number;
  filters?: Filter;
}

const ProductGrid = async ({pageNumber, filters}: Props) => {
  
    const {products ,limit, total} = await getProducts({page:pageNumber, limit:12, filters});
  return (
   <>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <Suspense key={product.id} fallback={<ProductSkeleton />}>
            <ProductCard product={product} />
          </Suspense>
        ))}
      </div>

      <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2">
        <PaginationWithLinks 
          page={pageNumber} 
          pageSize={limit} 
          totalCount={total}
        />
      </div>
    </>
  )
}

export default ProductGrid
