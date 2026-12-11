import React from "react";
import { PageHeaderSkeleton, ProductCardSkeleton, Skeleton } from "@/components/ui/Skeleton";

export default function CatalogLoading() {
  return (
    <div className="bg-paper">
      <PageHeaderSkeleton />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Department Tabs Skeleton */}
        <div className="flex gap-2 overflow-hidden border-b border-line pb-4">
          {Array.from({ length: 7 }).map((_, idx) => (
            <Skeleton key={idx} className="h-9 w-28 shrink-0 rounded-md" />
          ))}
        </div>

        {/* Filter Bar Skeleton */}
        <div className="mt-4 rounded-lg border border-line bg-white p-3.5">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
            <Skeleton className="h-11 md:col-span-4" />
            <Skeleton className="h-11 md:col-span-3" />
            <Skeleton className="h-11 md:col-span-2" />
            <Skeleton className="h-11 md:col-span-3" />
          </div>
        </div>

        {/* Product Grid Skeleton */}
        <div className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, idx) => (
            <ProductCardSkeleton key={idx} />
          ))}
        </div>
      </div>
    </div>
  );
}
