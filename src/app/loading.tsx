import React from "react";
import { ProductCardSkeleton, Skeleton } from "@/components/ui/Skeleton";

export default function HomeLoading() {
  return (
    <div className="bg-white">
      {/* Hero Skeleton */}
      <section className="bg-navy">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <div className="max-w-xl space-y-4">
            <div className="h-3.5 w-48 rounded bg-white/15" />
            <div className="h-11 w-full rounded bg-white/20 sm:h-14" />
            <div className="h-11 w-4/5 rounded bg-white/20 sm:h-14" />
            <div className="h-4 w-96 max-w-full rounded bg-white/12" />
            <div className="flex gap-3 pt-4">
              <div className="h-12 w-40 rounded-md bg-brand/60" />
              <div className="h-12 w-40 rounded-md bg-white/15" />
            </div>
          </div>
        </div>
      </section>

      {/* Ledger Bar Skeleton */}
      <div className="border-b border-line bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-line lg:grid-cols-4 lg:divide-y-0">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div key={idx} className="space-y-2 px-4 py-5 sm:px-6">
              <Skeleton className="h-6 w-32" />
              <Skeleton className="h-3 w-40" />
            </div>
          ))}
        </div>
      </div>

      {/* Product Grid Skeleton */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="mt-2 h-9 w-72 max-w-full" />
        <div className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, idx) => (
            <ProductCardSkeleton key={idx} />
          ))}
        </div>
      </div>
    </div>
  );
}
