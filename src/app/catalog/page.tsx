import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CatalogClient } from "@/components/CatalogClient";
import { PageHeader } from "@/components/PageHeader";
import { PRODUCTS } from "@/data/products";

export const metadata: Metadata = {
  title: "Hardware Product Catalog",
  description:
    "Browse cement, deformed rebar, Bosch & Makita power tools, PPR plumbing, electrical cables, paints, and roofing hardware in RWF from Isange Hardware, Kigali.",
};

function CatalogFallback() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 gap-3.5 sm:gap-6 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, idx) => (
          <div
            key={idx}
            className="h-96 animate-pulse rounded-3xl border border-line bg-white p-4"
          />
        ))}
      </div>
    </div>
  );
}

export default function CatalogPage() {
  return (
    <div className="bg-paper">
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Catalog" }]}
        title="Hardware & materials catalog"
        description={`Browse ${PRODUCTS.length} stocked lines by department. Add items to your Quote List and receive itemised RWF pricing on a formal proforma.`}
        action={
          <Link href="/quote" className="btn btn-primary">
            Custom BOQ quote
            <ArrowRight className="h-4 w-4" />
          </Link>
        }
      />

      <Suspense fallback={<CatalogFallback />}>
        <CatalogClient />
      </Suspense>
    </div>
  );
}
