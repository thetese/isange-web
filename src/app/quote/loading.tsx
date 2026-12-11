import React from "react";
import { PageHeaderSkeleton, Skeleton } from "@/components/ui/Skeleton";

export default function QuoteLoading() {
  return (
    <div className="bg-paper">
      <PageHeaderSkeleton />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Top Scope Strip */}
        <div className="mb-6 grid grid-cols-2 divide-x divide-y divide-line overflow-hidden rounded-lg border border-line bg-white sm:grid-cols-4 sm:divide-y-0">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div key={idx} className="space-y-2 px-4 py-3.5">
              <Skeleton className="h-2.5 w-24" />
              <Skeleton className="h-4 w-32" />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <Skeleton className="h-56 w-full rounded-lg" />
            <Skeleton className="h-52 w-full rounded-lg" />
            <Skeleton className="h-96 w-full rounded-lg" />
          </div>
          <div className="lg:col-span-4">
            <Skeleton className="h-[26rem] w-full rounded-lg" />
          </div>
        </div>
      </div>
    </div>
  );
}
