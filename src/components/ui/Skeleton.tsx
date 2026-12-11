import React from "react";

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className = "" }: SkeletonProps) {
  return <div aria-hidden="true" className={`skeleton-shimmer rounded ${className}`.trim()} />;
}

export function PageHeaderSkeleton() {
  return (
    <section className="border-b border-line bg-ink">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="h-3.5 w-36 rounded bg-white/15" />
        <div className="mt-4 h-9 w-72 max-w-full rounded bg-white/20 sm:h-11 sm:w-96" />
        <div className="mt-3 h-4 w-[32rem] max-w-full rounded bg-white/10" />
      </div>
    </section>
  );
}

export function ProductCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="flex flex-col overflow-hidden rounded-lg border border-line bg-white"
    >
      <Skeleton className="aspect-square w-full rounded-none" />
      <div className="flex flex-1 flex-col p-3.5 sm:p-4">
        <div className="flex items-center justify-between gap-2">
          <Skeleton className="h-3 w-16" />
          <Skeleton className="hidden h-3 w-20 sm:block" />
        </div>
        <Skeleton className="mt-2.5 h-4 w-full" />
        <Skeleton className="mt-1.5 h-4 w-3/4" />
        <Skeleton className="mt-2 hidden h-3 w-full sm:block" />

        <div className="mt-auto pt-4">
          <div className="flex items-end justify-between border-t border-line pt-3">
            <div className="space-y-1.5">
              <Skeleton className="h-3.5 w-24" />
              <Skeleton className="h-3 w-16" />
            </div>
            <Skeleton className="h-3 w-14" />
          </div>
          <Skeleton className="mt-3 h-10 w-full rounded-md" />
        </div>
      </div>
    </div>
  );
}
