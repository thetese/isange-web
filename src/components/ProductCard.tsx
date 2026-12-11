"use client";

import React from "react";
import Link from "next/link";
import { Minus, Plus } from "lucide-react";
import { type Product } from "@/data/products";
import { SmartImage } from "@/components/SmartImage";
import { useQuoteCart } from "@/context/QuoteCartContext";

interface ProductCardProps {
  product: Product;
  eager?: boolean;
}

export function ProductCard({ product, eager = false }: ProductCardProps) {
  const { items, addItem, updateQuantity } = useQuoteCart();
  const existing = items.find((entry) => entry.productId === product.id);
  const currentQty = existing ? existing.quantity : 0;

  const statusColor =
    product.stockStatus === "In Stock"
      ? "text-emerald-700"
      : product.stockStatus === "Low Stock"
        ? "text-brand"
        : "text-muted";

  const dotColor =
    product.stockStatus === "In Stock"
      ? "bg-emerald-600"
      : product.stockStatus === "Low Stock"
        ? "bg-brand"
        : "bg-muted";

  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-line bg-white transition-all duration-150 hover:border-ink/45 hover:shadow-card-hover">
      {/* Clean Square Product Photo */}
      <Link
        href={`/product/${product.slug}`}
        className="relative aspect-square w-full overflow-hidden border-b border-line bg-concrete"
      >
        <SmartImage
          src={product.image}
          alt={product.name}
          fill
          eager={eager}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        {product.stockStatus === "Low Stock" ? (
          <span className="absolute left-2.5 top-2.5 rounded bg-brand px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white">
            Low Stock
          </span>
        ) : product.stockStatus === "Bulk Order" ? (
          <span className="absolute left-2.5 top-2.5 rounded bg-ink/90 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white">
            Bulk Order
          </span>
        ) : null}
      </Link>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-3.5 sm:p-4">
        <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
          <span className="truncate font-semibold uppercase text-ink/75">{product.brand}</span>
          <span className="hidden shrink-0 text-muted sm:inline">{product.sku}</span>
        </div>

        <Link
          href={`/product/${product.slug}`}
          className="mt-1.5 line-clamp-3 font-display text-[15px] font-bold leading-snug text-ink transition-colors hover:text-brand sm:text-base"
          title={product.name}
        >
          {product.name}
        </Link>

        <p className="mt-1 hidden line-clamp-2 text-xs leading-relaxed text-muted sm:block">
          {product.shortDescription}
        </p>

        <div className="mt-auto pt-3.5">
          <div className="flex items-end justify-between gap-1.5 border-t border-line pt-3">
            <div className="min-w-0">
              <p className="text-xs font-bold text-ink sm:text-[13px]">Price on request</p>
              <p className="truncate text-[11px] text-muted">Per {product.unit}</p>
            </div>
            <span className={`inline-flex shrink-0 items-center gap-1 text-[11px] font-medium ${statusColor}`}>
              <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${dotColor}`} />
              <span>{product.stockStatus}</span>
            </span>
          </div>

          <div className="mt-3">
            {currentQty > 0 ? (
              <div className="grid h-10 grid-cols-[38px_1fr_38px] items-center overflow-hidden rounded-md border border-ink bg-paper">
                <button
                  type="button"
                  onClick={() => updateQuantity(product.id, currentQty - 1)}
                  aria-label={`Decrease ${product.name} quantity`}
                  className="flex h-full cursor-pointer items-center justify-center text-ink transition-colors hover:bg-ink hover:text-white"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="flex items-center justify-center gap-1 border-x border-line font-mono text-xs font-bold tabular-nums text-ink">
                  {currentQty}
                  <span className="hidden font-sans text-[11px] font-medium text-muted sm:inline">
                    in quote
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => updateQuantity(product.id, currentQty + 1)}
                  aria-label={`Increase ${product.name} quantity`}
                  className="flex h-full cursor-pointer items-center justify-center text-ink transition-colors hover:bg-ink hover:text-white"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => addItem(product.id, 1)}
                className="btn btn-dark btn-sm h-10 w-full hover:border-brand-dark hover:bg-brand"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add to Quote</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
