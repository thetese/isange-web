"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus } from "lucide-react";
import { type Product } from "@/data/products";
import { useQuoteCart } from "@/context/QuoteCartContext";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { items, addItem, updateQuantity } = useQuoteCart();
  const existing = items.find((entry) => entry.productId === product.id);
  const currentQty = existing ? existing.quantity : 0;

  const dotClass =
    product.stockStatus === "In Stock"
      ? "bg-emerald-600"
      : product.stockStatus === "Low Stock"
        ? "bg-amber-500"
        : "bg-muted";

  const statusTextClass =
    product.stockStatus === "In Stock"
      ? "text-emerald-700"
      : product.stockStatus === "Low Stock"
        ? "text-amber-700"
        : "text-muted";

  return (
    <article className="group flex flex-col border-2 border-line bg-white transition-all duration-150 hover:border-ink hover:shadow-hard">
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
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        {product.stockStatus === "Low Stock" ? (
          <span className="absolute left-0 top-0 bg-brand px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
            Low Stock
          </span>
        ) : null}
      </Link>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] sm:text-[11px] font-bold uppercase text-muted">
            {product.brand}
          </span>
          <span className="hidden sm:inline font-mono text-[11px] text-muted">{product.sku}</span>
        </div>

        <Link
          href={`/product/${product.slug}`}
          className="mt-1 font-display text-base sm:text-lg font-bold uppercase leading-tight text-ink line-clamp-2 hover:underline decoration-brand decoration-2 underline-offset-4"
        >
          {product.name}
        </Link>

        <p className="hidden sm:block mt-1 text-sm text-muted line-clamp-2">
          {product.shortDescription}
        </p>

        <div className="mt-auto pt-3">
          <div className="border-t-2 border-line pt-3">
            <p className="font-display text-sm font-bold uppercase text-ink">Price on request</p>
            <p className="text-xs text-muted">Sold per {product.unit}</p>

            <div className="mt-1.5 flex items-center gap-1.5">
              <span className={`h-1.5 w-1.5 shrink-0 ${dotClass}`} />
              <span className={`text-[11px] font-semibold uppercase tracking-wide ${statusTextClass}`}>
                {product.stockStatus}
              </span>
            </div>
          </div>

          <div className="mt-3">
            {currentQty > 0 ? (
              <div className="grid h-11 grid-cols-[44px_1fr_44px] border-2 border-ink bg-brand/10">
                <button
                  type="button"
                  onClick={() => updateQuantity(product.id, currentQty - 1)}
                  aria-label={`Decrease ${product.name} quantity`}
                  className="flex items-center justify-center text-ink hover:bg-brand hover:text-white transition-colors cursor-pointer"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="flex items-center justify-center gap-1 font-mono text-sm font-bold text-ink">
                  {currentQty}
                  <span className="hidden sm:inline font-sans text-xs font-semibold text-muted">
                    in quote
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => updateQuantity(product.id, currentQty + 1)}
                  aria-label={`Increase ${product.name} quantity`}
                  className="flex items-center justify-center text-ink hover:bg-brand hover:text-white transition-colors cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => addItem(product.id, 1)}
                className="btn btn-dark btn-sm w-full h-11 hover:bg-brand hover:text-white"
              >
                <Plus className="h-4 w-4" />
                Add to Quote
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
