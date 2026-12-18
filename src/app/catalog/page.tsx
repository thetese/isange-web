import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CatalogClient } from "@/components/CatalogClient";
import { PageHeader } from "@/components/PageHeader";
import { ProductCardSkeleton, Skeleton } from "@/components/ui/Skeleton";
import { SITE_CONFIG } from "@/lib/site-config";

const CATALOG_TITLE = "Hardware Product Catalog";
const CATALOG_DESCRIPTION =
  "Browse cement, deformed rebar, Bosch & Makita power tools, PPR plumbing, electrical cables, paints, and roofing hardware in RWF from Isange Hardware, Kigali.";

export const metadata: Metadata = {
  title: CATALOG_TITLE,
  description: CATALOG_DESCRIPTION,
  alternates: {
    canonical: "/catalog",
  },
  openGraph: {
    type: "website",
    url: "/catalog",
    title: `${CATALOG_TITLE} | Isange Hardware — Kigali, Rwanda`,
    description: CATALOG_DESCRIPTION,
    images: [
      {
        url: SITE_CONFIG.ogImage,
        alt: "Isange Hardware Product Catalog — Kigali, Rwanda",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${CATALOG_TITLE} | Isange Hardware — Kigali, Rwanda`,
    description: CATALOG_DESCRIPTION,
    images: [SITE_CONFIG.ogImage],
  },
};

function CatalogFallback() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex gap-2 overflow-hidden border-b border-line pb-4">
        {Array.from({ length: 7 }).map((_, idx) => (
          <Skeleton key={idx} className="h-9 w-28 shrink-0 rounded-md" />
        ))}
      </div>
      <div className="mt-4 rounded-lg border border-line bg-white p-3.5">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <Skeleton className="h-11 md:col-span-4" />
          <Skeleton className="h-11 md:col-span-3" />
          <Skeleton className="h-11 md:col-span-2" />
          <Skeleton className="h-11 md:col-span-3" />
        </div>
      </div>
      <div className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, idx) => (
          <ProductCardSkeleton key={idx} />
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
        title="Hardware & Materials Catalog"
        description="Browse hardware & building supplies by department. Add items to your Quote List and receive itemised RWF pricing on a formal proforma."
        action={
          <Link href="/quote" className="btn btn-primary">
            Custom BOQ Quote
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
