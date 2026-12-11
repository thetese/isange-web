import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ClipboardList, Search } from "lucide-react";
import { CATEGORIES } from "@/data/products";

export default function NotFound() {
  return (
    <div className="bg-paper">
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="rounded-lg border border-line bg-white p-8 shadow-subtle sm:p-12">
          <p className="eyebrow text-brand">
            <span className="h-[2px] w-5 bg-brand" />
            Error 404 · Page Not Found
          </p>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-ink sm:text-4xl">
            We couldn&apos;t find that page or product
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
            The link may have changed, or the item you are looking for is quoted through our
            contractor BOQ desk. Browse our stocked departments below or send us your material list.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/catalog" className="btn btn-primary">
              <Search className="h-4 w-4" />
              Browse Full Catalog
            </Link>
            <Link href="/quote" className="btn btn-dark">
              <ClipboardList className="h-4 w-4" />
              Request a BOQ Quote
            </Link>
            <Link href="/" className="btn btn-outline">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
          </div>

          <div className="mt-9 border-t border-line pt-6">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
              Jump to a department
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {CATEGORIES.map((category) => (
                <Link
                  key={category.slug}
                  href={`/catalog?category=${category.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-md border border-line bg-paper px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white"
                >
                  {category.shortLabel}
                  <ArrowRight className="h-3 w-3" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
