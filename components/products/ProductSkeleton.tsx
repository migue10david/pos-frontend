import React from 'react'
import { Skeleton } from '../ui/skeleton'

const ProductSkeleton = () => {
  return (
   <div className="flex flex-col space-y-3">
          <Skeleton className="h-[120px] w-full rounded-xl" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-4 w-1/3" />
          </div>
        </div>
  )
}

export default ProductSkeleton
