import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronRight, ShieldCheck, Truck } from "lucide-react";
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

  const badgeStyle =
    product.stockStatus === "In Stock"
      ? "bg-white/95 text-emerald-800 ring-1 ring-ink/10"
      : product.stockStatus === "Low Stock"
        ? "bg-brand text-white shadow-hard-brand"
        : "bg-ink/85 text-white ring-1 ring-white/15";

  const dotClass =
    product.stockStatus === "In Stock"
      ? "bg-emerald-500"
      : product.stockStatus === "Low Stock"
        ? "bg-white"
        : "bg-amber-400";

  return (
    <div className="bg-paper">
      {/* Breadcrumb Bar */}
      <div className="border-b border-line bg-white/80 backdrop-blur print:hidden">
        <div className="mx-auto max-w-7xl px-4 py-3.5 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs text-muted"
          >
            <Link href="/" className="transition-colors hover:text-ink">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-muted/50" />
            <Link href="/catalog" className="transition-colors hover:text-ink">
              Catalog
            </Link>
            {category ? (
              <>
                <ChevronRight className="h-3.5 w-3.5 text-muted/50" />
                <Link
                  href={`/catalog?category=${category.slug}`}
                  className="transition-colors hover:text-ink"
                >
                  {category.title}
                </Link>
              </>
            ) : null}
            <ChevronRight className="h-3.5 w-3.5 text-muted/50" />
            <span className="max-w-[14rem] truncate font-semibold text-ink sm:max-w-sm">
              {product.name}
            </span>
          </nav>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        {/* Print-only Spec Sheet Header */}
        <div className="mb-6 hidden items-center justify-between gap-4 border-b border-ink pb-3 print:flex">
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

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Product Gallery */}
          <div className="lg:col-span-6 lg:sticky lg:top-24 lg:self-start">
            <div className="relative aspect-square w-full overflow-hidden rounded-[2rem] border border-line bg-white shadow-lift sm:aspect-[4/3]">
              <Image
                src={product.image}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <span
                className={`absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider backdrop-blur-md ${badgeStyle}`}
              >
                <span className={`h-2 w-2 rounded-full ${dotClass}`} />
                {product.stockStatus}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 print:hidden">
              <div className="flex items-start gap-3.5 rounded-2xl border border-line bg-white p-4 shadow-soft">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ink text-white">
                  <Truck className="h-4 w-4 text-brand-bright" />
                </div>
                <div>
                  <p className="text-xs font-bold tracking-tight text-ink">
                    Same-Day Kigali Dispatch
                  </p>
                  <p className="mt-0.5 text-xs text-muted">Or Gisozi depot yard pickup</p>
                </div>
              </div>
              <div className="flex items-start gap-3.5 rounded-2xl border border-line bg-white p-4 shadow-soft">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ink text-white">
                  <ShieldCheck className="h-4 w-4 text-brand-bright" />
                </div>
                <div>
                  <p className="text-xs font-bold tracking-tight text-ink">
                    EBM &amp; Proforma Ready
                  </p>
                  <p className="mt-0.5 text-xs text-muted">Official VAT invoices issued</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Specs & Quote Actions */}
          <div className="space-y-6 lg:col-span-6">
            <div>
              {category && categoryIndex >= 0 ? (
                <p className="eyebrow mb-3 text-brand">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                  {category.title} · {String(categoryIndex + 1).padStart(2, "0")} /{" "}
                  {String(CATEGORIES.length).padStart(2, "0")}
                </p>
              ) : null}

              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center rounded-full bg-brand px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-white">
                  {product.brand}
                </span>
                <span className="inline-flex items-center rounded-full border border-line bg-white px-3 py-1 font-mono text-xs text-muted">
                  SKU: {product.sku}
                </span>
              </div>

              <h1 className="mt-4 font-display text-3xl font-extrabold leading-[1.02] tracking-[-0.03em] text-ink font-wide sm:text-4xl lg:text-[2.6rem]">
                {product.name}
              </h1>

              {category ? (
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="chip">
                    <span className="font-mono text-[10px] font-bold text-brand">FR</span>
                    {category.tradeNames.fr}
                  </span>
                  <span className="chip">
                    <span className="font-mono text-[10px] font-bold text-brand">RW</span>
                    {category.tradeNames.rw}
                  </span>
                </div>
              ) : null}

              <p className="mt-4 text-base leading-relaxed text-muted">
                {product.shortDescription}
              </p>

              <div className="mt-6 rounded-2xl border border-line bg-white p-5 shadow-soft">
                <p className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                  Price on request
                </p>
                <p className="mt-1 text-sm text-muted">
                  Sold per <span className="font-semibold text-ink">{product.unit}</span> · Itemised
                  RWF proforma returned within 2 business hours
                </p>
              </div>
            </div>

            <ProductDetailActions product={product} />

            {/* Technical Specifications Table */}
            <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-soft">
              <div className="flex items-center justify-between border-b border-line bg-ink px-5 py-4 text-white">
                <h2 className="font-display text-base font-bold tracking-tight">
                  Technical specifications
                </h2>
                <span className="font-mono text-[11px] uppercase tracking-wider text-white/60">
                  {product.specs.length} specs
                </span>
              </div>
              <dl className="divide-y divide-line">
                {product.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid grid-cols-1 gap-1 px-5 py-3.5 text-sm odd:bg-paper/70 sm:grid-cols-3"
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
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Available at {SITE_CONFIG.location}
              </span>
              <Link
                href="/catalog"
                className="inline-flex items-center gap-1.5 font-display text-sm font-semibold text-ink transition-colors hover:text-brand"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to catalog
              </Link>
            </div>
          </div>
        </div>

        {/* Previous / Next Product Navigation */}
        <nav
          aria-label="Adjacent products"
          className="mt-12 grid grid-cols-1 gap-4 border-t border-line pt-8 sm:grid-cols-2 print:hidden"
        >
          <Link
            href={`/product/${prevProduct.slug}`}
            className="group rounded-2xl border border-line bg-white p-5 shadow-soft transition-all hover:-translate-y-0.5 hover:border-ink/25 hover:shadow-lift"
          >
            <span className="eyebrow text-muted">
              <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
              Previous product
            </span>
            <p className="mt-1.5 line-clamp-2 font-display text-base font-bold tracking-tight text-ink group-hover:text-brand">
              {prevProduct.name}
            </p>
          </Link>
          <Link
            href={`/product/${nextProduct.slug}`}
            className="group rounded-2xl border border-line bg-white p-5 text-right shadow-soft transition-all hover:-translate-y-0.5 hover:border-ink/25 hover:shadow-lift"
          >
            <span className="eyebrow justify-end text-muted">
              Next product
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </span>
            <p className="mt-1.5 line-clamp-2 font-display text-base font-bold tracking-tight text-ink group-hover:text-brand">
              {nextProduct.name}
            </p>
          </Link>
        </nav>

        {/* Related Products */}
        {relatedProducts.length > 0 ? (
          <section className="mt-16 border-t border-line pt-12 print:hidden">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="eyebrow text-brand">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                  Same department
                </p>
                <h2 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-ink">
                  More in {category?.title ?? "this department"}
                </h2>
              </div>
              {category ? (
                <Link
                  href={`/catalog?category=${category.slug}`}
                  className="btn btn-outline btn-sm"
                >
                  View department
                  <ArrowRight className="h-4 w-4" />
                </Link>
              ) : null}
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-6 lg:grid-cols-3">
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
