import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, ChevronRight, ShieldCheck, Truck } from "lucide-react";
import {
  CATEGORIES,
  getCategoryBySlug,
  getCategoryIndex,
  getProductBySlug,
  getProductsByCategory,
  PRODUCTS,
} from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { ProductDetailActions } from "@/components/ProductDetailActions";
import { SITE_CONFIG } from "@/lib/site-config";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Product Not Found" };
  }
  return {
    title: `${product.name} (${product.sku})`,
    description: `${product.shortDescription} Request an itemised quote per ${product.unit} from Isange Hardware, Kigali.`,
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const category = getCategoryBySlug(product.category);
  const categoryIndex = getCategoryIndex(product.category);
  const productIndex = PRODUCTS.findIndex((item) => item.id === product.id);
  const prevProduct = PRODUCTS[(productIndex - 1 + PRODUCTS.length) % PRODUCTS.length];
  const nextProduct = PRODUCTS[(productIndex + 1) % PRODUCTS.length];

  const relatedProducts = getProductsByCategory(product.category)
    .filter((item) => item.id !== product.id)
    .slice(0, 3);

  return (
    <div className="bg-white">
      <div className="border-b-2 border-line bg-concrete print:hidden">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs uppercase tracking-wide text-muted"
          >
            <Link href="/" className="hover:text-ink transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/catalog" className="hover:text-ink transition-colors">
              Catalog
            </Link>
            {category ? (
              <>
                <ChevronRight className="h-3.5 w-3.5" />
                <Link
                  href={`/catalog?category=${category.slug}`}
                  className="hover:text-ink transition-colors"
                >
                  {category.title}
                </Link>
              </>
            ) : null}
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="max-w-[12rem] truncate font-semibold text-ink sm:max-w-xs">
              {product.name}
            </span>
          </nav>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        {/* Print-only Spec Sheet Header */}
        <div className="hidden print:flex items-center justify-between gap-4 border-b-2 border-ink pb-3 mb-6">
          <div>
            <p className="font-display text-2xl font-extrabold uppercase text-ink">
              ISANGE HARDWARE LTD — Product Spec Sheet
            </p>
            <p className="mt-1 font-mono text-xs text-muted">
              {SITE_CONFIG.phoneDisplay} · {SITE_CONFIG.email} · {SITE_CONFIG.location}
            </p>
          </div>
          <Image
            src="/images/isange-logo.png"
            alt="Isange Hardware Ltd"
            width={770}
            height={534}
            className="h-12 w-auto object-contain"
          />
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Product Gallery */}
          <div className="lg:col-span-6">
            <div className="relative aspect-square w-full overflow-hidden border-2 border-line bg-concrete sm:aspect-[4/3]">
              <Image
                src={product.image}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <span
                className={`absolute left-0 top-0 px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider ${
                  product.stockStatus === "Low Stock"
                    ? "bg-brand text-white"
                    : "bg-ink text-white"
                }`}
              >
                {product.stockStatus}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 print:hidden">
              <div className="card flex items-start gap-3 p-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center bg-ink text-white border-b-4 border-brand">
                  <Truck className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-ink">
                    Same-Day Kigali Dispatch
                  </p>
                  <p className="text-xs text-muted">Or Gisozi depot yard pickup</p>
                </div>
              </div>
              <div className="card flex items-start gap-3 p-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center bg-ink text-white border-b-4 border-brand">
                  <ShieldCheck className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-ink">
                    EBM &amp; Proforma Ready
                  </p>
                  <p className="text-xs text-muted">Official VAT invoices issued</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Specs & Quote Actions */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              {category && categoryIndex >= 0 ? (
                <p className="eyebrow text-muted mb-2">
                  <span className="h-2.5 w-2.5 bg-brand" />
                  {category.title} — {String(categoryIndex + 1).padStart(2, "0")} /{" "}
                  {String(CATEGORIES.length).padStart(2, "0")}
                </p>
              ) : null}

              <div className="flex items-center gap-3 text-xs">
                <span className="bg-brand px-2.5 py-1 font-mono font-bold uppercase tracking-wider text-white">
                  {product.brand}
                </span>
                <span className="font-mono text-muted">SKU: {product.sku}</span>
              </div>

              <h1 className="mt-3 font-display text-3xl font-extrabold leading-[0.95] text-ink sm:text-4xl">
                {product.name}
              </h1>

              {category ? (
                <div className="mt-3 border-l-4 border-brand bg-concrete px-4 py-3 text-sm space-y-1">
                  <p>
                    <span className="font-mono font-bold text-ink">FR:</span>{" "}
                    <span className="text-ink/85">{category.tradeNames.fr}</span>
                  </p>
                  <p>
                    <span className="font-mono font-bold text-ink">RW:</span>{" "}
                    <span className="text-ink/85">{category.tradeNames.rw}</span>
                  </p>
                </div>
              ) : null}

              <p className="mt-3 text-base leading-relaxed text-muted">
                {product.shortDescription}
              </p>

              <div className="mt-5 border-y-2 border-ink py-4">
                <p className="font-display text-3xl font-extrabold uppercase text-ink">
                  Price on request
                </p>
                <p className="mt-1 text-sm text-muted">
                  Sold per {product.unit} · Itemised RWF proforma within 2 business hours
                </p>
              </div>
            </div>

            <ProductDetailActions product={product} />

            {/* Technical Specifications Table */}
            <div className="overflow-hidden border-2 border-ink bg-white">
              <div className="bg-ink px-4 py-3 text-white">
                <h2 className="font-display text-base font-bold tracking-wider">
                  Technical Specifications
                </h2>
              </div>
              <dl className="divide-y divide-line">
                {product.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid grid-cols-1 gap-1 px-4 py-3 text-sm odd:bg-concrete/60 sm:grid-cols-3"
                  >
                    <dt className="font-medium text-muted">{spec.label}</dt>
                    <dd className="font-mono text-xs font-semibold text-ink sm:col-span-2 sm:text-sm">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs text-muted print:hidden">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="h-4 w-4 text-emerald-700" />
                Available at {SITE_CONFIG.location}
              </span>
              <Link
                href="/catalog"
                className="inline-flex items-center gap-1.5 font-display text-sm font-bold uppercase text-ink underline decoration-brand decoration-2 underline-offset-4"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to Catalog
              </Link>
            </div>
          </div>
        </div>

        {/* Previous / Next Product Navigation */}
        <nav
          aria-label="Adjacent products"
          className="mt-10 grid grid-cols-2 gap-3 border-t-2 border-line pt-6 print:hidden"
        >
          <Link
            href={`/product/${prevProduct.slug}`}
            className="card p-4 hover:border-ink transition-colors"
          >
            <span className="eyebrow text-muted">← Previous</span>
            <p className="mt-1 font-display text-base font-bold uppercase text-ink line-clamp-2">
              {prevProduct.name}
            </p>
          </Link>
          <Link
            href={`/product/${nextProduct.slug}`}
            className="card p-4 text-right hover:border-ink transition-colors"
          >
            <span className="eyebrow justify-end text-muted">Next →</span>
            <p className="mt-1 font-display text-base font-bold uppercase text-ink line-clamp-2">
              {nextProduct.name}
            </p>
          </Link>
        </nav>

        {/* Related Products */}
        {relatedProducts.length > 0 ? (
          <section className="mt-16 border-t-2 border-line pt-12 print:hidden">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="font-display text-3xl font-extrabold text-ink">
                More in {category?.title ?? "This Department"}
              </h2>
              {category ? (
                <Link
                  href={`/catalog?category=${category.slug}`}
                  className="btn btn-outline btn-sm"
                >
                  View Department →
                </Link>
              ) : null}
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
              {relatedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}
