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
import { SmartImage } from "@/components/SmartImage";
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
  const title = `${product.name} (${product.sku})`;
  const description = `${product.shortDescription} Request an itemised quote per ${product.unit} from Isange Hardware, Kigali.`;
  const canonicalPath = `/product/${product.slug}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: "website",
      url: canonicalPath,
      title: `${title} | Isange Hardware — Kigali, Rwanda`,
      description,
      images: [
        {
          url: product.image,
          alt: product.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Isange Hardware — Kigali, Rwanda`,
      description,
      images: [product.image],
    },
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
    .slice(0, 4);

  const badgeStyle =
    product.stockStatus === "In Stock"
      ? "bg-white text-emerald-800 border border-line"
      : product.stockStatus === "Low Stock"
        ? "bg-brand text-white"
        : "bg-ink text-white";

  const productUrl = `${SITE_CONFIG.url}/product/${product.slug}`;
  const breadcrumbItems = [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
    { "@type": "ListItem", position: 2, name: "Catalog", item: `${SITE_CONFIG.url}/catalog` },
    ...(category
      ? [
          {
            "@type": "ListItem",
            position: 3,
            name: category.title,
            item: `${SITE_CONFIG.url}/catalog?category=${category.slug}`,
          },
          { "@type": "ListItem", position: 4, name: product.name, item: productUrl },
        ]
      : [{ "@type": "ListItem", position: 3, name: product.name, item: productUrl }]),
  ];

  const productJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        "@id": `${productUrl}#product`,
        name: product.name,
        sku: product.sku,
        url: productUrl,
        image: `${SITE_CONFIG.url}${product.image}`,
        description: product.shortDescription,
        brand: {
          "@type": "Brand",
          name: product.brand,
        },
        ...(category ? { category: category.title } : {}),
        additionalProperty: product.specs.map((spec) => ({
          "@type": "PropertyValue",
          name: spec.label,
          value: spec.value,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbItems,
      },
    ],
  };

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      {/* Breadcrumb Bar */}
      <div className="border-b border-line bg-paper print:hidden">
        <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 font-mono text-xs text-muted"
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

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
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
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-line bg-concrete sm:aspect-[3/2]">
              <SmartImage
                src={product.image}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className={
                  /^\/images\/(cement-(cimerwa|prime-ramba|twiga|hima|simba)|prod-paint-|prod-red-oxide-primer-5l|prod-ppr-fittings|prod-brass-ball-valve|prod-twin-earth-cable|prod-led-floodlight-100w|prod-double-socket-usbc|prod-muba-boards|prod-corner-tape|prod-gypsum-plaster-25kg|prod-sikalatex|prod-powerfix-tile-adhesive|prod-enduit-putty-25kg|shop-pipe-wrench|yard-sika-hydrofuge)/.test(
                    product.image,
                  )
                    ? "object-contain p-2 sm:p-4"
                    : "object-cover"
                }
              />
              <span
                className={`absolute left-3 top-3 rounded px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider ${badgeStyle}`}
              >
                {product.stockStatus}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 print:hidden">
              <div className="flex items-start gap-3 rounded-lg border border-line bg-paper p-4">
                <Truck className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                <div>
                  <p className="text-xs font-bold text-ink">Same-Day Kigali Dispatch</p>
                  <p className="mt-0.5 text-xs text-muted">Or Gisozi depot yard pickup</p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-lg border border-line bg-paper p-4">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                <div>
                  <p className="text-xs font-bold text-ink">EBM &amp; Proforma Ready</p>
                  <p className="mt-0.5 text-xs text-muted">Official VAT invoices issued</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Specs & Quote Actions */}
          <div className="space-y-6 lg:col-span-6">
            <div>
              {category && categoryIndex >= 0 ? (
                <p className="eyebrow mb-2 text-brand">
                  <span className="h-[2px] w-4 bg-brand" />
                  {category.title} · {String(categoryIndex + 1).padStart(2, "0")} /{" "}
                  {String(CATEGORIES.length).padStart(2, "0")}
                </p>
              ) : null}

              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded bg-ink px-2.5 py-0.5 font-mono text-xs font-semibold uppercase tracking-wider text-white">
                  {product.brand}
                </span>
                <span className="font-mono text-xs text-muted">SKU: {product.sku}</span>
              </div>

              <h1 className="mt-3 font-display text-3xl font-bold leading-[1.08] tracking-[-0.025em] text-ink sm:text-4xl">
                {product.name}
              </h1>

              {category ? (
                <div className="mt-3.5 flex flex-wrap gap-2">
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

              <div className="mt-5 border-y border-line py-4">
                <p className="font-display text-2xl font-bold text-ink">Price on request</p>
                <p className="mt-1 text-sm text-muted">
                  Sold per <span className="font-semibold text-ink">{product.unit}</span> · Itemised
                  RWF proforma within 2 business hours
                </p>
              </div>
            </div>

            <ProductDetailActions product={product} />

            {/* Technical Specifications Table */}
            <div className="overflow-hidden rounded-lg border border-line bg-white">
              <div className="flex items-center justify-between border-b border-line bg-ink px-4 py-3 text-white">
                <h2 className="font-display text-sm font-bold tracking-wide">
                  Technical Specifications
                </h2>
                <span className="font-mono text-[11px] text-white/65">
                  {product.specs.length} specs
                </span>
              </div>
              <dl className="divide-y divide-line">
                {product.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid grid-cols-1 gap-1 px-4 py-3 text-sm odd:bg-paper sm:grid-cols-3"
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
                className="inline-flex items-center gap-1.5 font-display text-sm font-semibold text-ink hover:text-brand"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Catalog
              </Link>
            </div>
          </div>
        </div>

        {/* Previous / Next Product Navigation */}
        <nav
          aria-label="Adjacent products"
          className="mt-10 grid grid-cols-1 gap-3 border-t border-line pt-6 sm:grid-cols-2 print:hidden"
        >
          <Link
            href={`/product/${prevProduct.slug}`}
            className="group flex items-center gap-3.5 rounded-lg border border-line bg-paper p-4 transition-colors hover:border-ink hover:bg-white"
          >
            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded border border-line bg-concrete">
              <SmartImage
                src={prevProduct.image}
                alt=""
                fill
                sizes="48px"
                className="object-cover"
              />
            </div>
            <div className="min-w-0 flex-1">
              <span className="eyebrow text-muted">
                <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
                Previous product
              </span>
              <p className="mt-1 line-clamp-2 font-display text-sm font-bold text-ink transition-colors group-hover:text-brand sm:text-base">
                {prevProduct.name}
              </p>
            </div>
          </Link>
          <Link
            href={`/product/${nextProduct.slug}`}
            className="group flex items-center justify-end gap-3.5 rounded-lg border border-line bg-paper p-4 text-right transition-colors hover:border-ink hover:bg-white"
          >
            <div className="min-w-0 flex-1">
              <span className="eyebrow justify-end text-muted">
                Next product
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
              <p className="mt-1 line-clamp-2 font-display text-sm font-bold text-ink transition-colors group-hover:text-brand sm:text-base">
                {nextProduct.name}
              </p>
            </div>
            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded border border-line bg-concrete">
              <SmartImage
                src={nextProduct.image}
                alt=""
                fill
                sizes="48px"
                className="object-cover"
              />
            </div>
          </Link>
        </nav>

        {/* Related Products */}
        {relatedProducts.length > 0 ? (
          <section className="mt-14 border-t border-line pt-10 print:hidden">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                More in {category?.title ?? "This Department"}
              </h2>
              {category ? (
                <Link
                  href={`/catalog?category=${category.slug}`}
                  className="btn btn-outline btn-sm"
                >
                  View Department
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              ) : null}
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
              {relatedProducts.map((item) => (
                <ProductCard key={item.id} product={item} eager />
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}
