"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { type Product } from "@/data/products";
import { useQuoteCart } from "@/context/QuoteCartContext";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { items, addItem, updateQuantity } = useQuoteCart();
  const existing = items.find((entry) => entry.productId === product.id);
  const currentQty = existing ? existing.quantity : 0;

  const badgeStyle =
    product.stockStatus === "In Stock"
      ? "bg-white/90 text-emerald-800 ring-1 ring-ink/10"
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
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-ink/20 hover:shadow-lift">
      {/* Square Photo Frame */}
      <Link
        href={`/product/${product.slug}`}
        className="relative aspect-square w-full overflow-hidden bg-concrete"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-ink/25 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        {/* Stock pill */}
        <span
          className={`absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider backdrop-blur-md ${badgeStyle}`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${dotClass}`} />
          {product.stockStatus}
        </span>

        {/* Quick-view indicator */}
        <span className="absolute right-3 top-3 flex h-8 w-8 translate-y-1 items-center justify-center rounded-full bg-white/90 text-ink opacity-0 shadow-soft backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </Link>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-3.5 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate font-mono text-[10px] font-semibold uppercase tracking-wider text-brand sm:text-[11px]">
            {product.brand}
          </span>
          <span className="hidden shrink-0 font-mono text-[10px] text-muted/80 sm:inline">
            {product.sku}
          </span>
        </div>

        <Link
          href={`/product/${product.slug}`}
          className="mt-1.5 line-clamp-2 font-display text-[15px] font-bold leading-snug tracking-tight text-ink transition-colors hover:text-brand sm:text-lg"
        >
          {product.name}
        </Link>

        <p className="mt-1.5 hidden line-clamp-2 text-xs leading-relaxed text-muted sm:block">
          {product.shortDescription}
        </p>

        <div className="mt-auto pt-4">
          <div className="flex items-baseline justify-between gap-2 border-t border-line/80 pt-3">
            <div>
              <p className="font-display text-xs font-bold tracking-tight text-ink sm:text-sm">
                Price on request
              </p>
              <p className="text-[11px] text-muted">Per {product.unit}</p>
            </div>
            {product.bulkDiscountPercent > 0 ? (
              <span className="hidden rounded-full bg-brand/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-brand sm:inline-flex">
                Bulk {product.bulkMinQty}+
              </span>
            ) : null}
          </div>

          <div className="mt-3">
            {currentQty > 0 ? (
              <div className="grid h-11 grid-cols-[40px_1fr_40px] items-center rounded-full border border-ink/15 bg-ink p-1 text-white shadow-soft">
                <button
                  type="button"
                  onClick={() => updateQuantity(product.id, currentQty - 1)}
                  aria-label={`Decrease ${product.name} quantity`}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-white transition-colors hover:bg-brand"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="flex items-center justify-center gap-1 font-mono text-xs font-bold tabular-nums">
                  {currentQty}
                  <span className="hidden font-sans text-[11px] font-medium text-white/70 sm:inline">
                    in quote
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => updateQuantity(product.id, currentQty + 1)}
                  aria-label={`Increase ${product.name} quantity`}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-white transition-colors hover:bg-brand"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => addItem(product.id, 1)}
                className="btn btn-dark btn-sm h-11 w-full hover:bg-brand"
              >
                <Plus className="h-4 w-4" />
                <span>Add to quote</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
