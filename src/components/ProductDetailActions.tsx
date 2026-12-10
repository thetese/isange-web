"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, MessageCircle, Minus, Plus, Printer, ShoppingBag, Tag } from "lucide-react";
import { type Product } from "@/data/products";
import { useQuoteCart } from "@/context/QuoteCartContext";
import { buildWhatsAppUrl } from "@/lib/site-config";

interface ProductDetailActionsProps {
  product: Product;
}

export function ProductDetailActions({ product }: ProductDetailActionsProps) {
  const router = useRouter();
  const { addItem, openDrawer } = useQuoteCart();
  const [quantity, setQuantity] = useState<number>(1);

  const directWhatsAppUrl = buildWhatsAppUrl(
    `Hello Isange Hardware, please share current price & availability for:\n- ${product.name} (${product.sku})\n- Quantity: ${quantity} × ${product.unit}`,
  );

  function handleQtyChange(rawValue: string) {
    const parsed = Number.parseInt(rawValue, 10);
    if (Number.isNaN(parsed) || parsed < 1) {
      setQuantity(1);
    } else {
      setQuantity(Math.min(parsed, 9999));
    }
  }

  return (
    <div className="space-y-4 print:hidden">
      {product.bulkDiscountPercent > 0 ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-brand/20 bg-brand/[0.04] px-4 py-3.5 text-sm text-ink">
          <div className="flex items-start gap-2.5 sm:items-center">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand">
              <Tag className="h-4 w-4" />
            </span>
            <span>
              <strong>Contractor volumes:</strong> ordering{" "}
              <strong>
                {product.bulkMinQty}+ {product.unit}s
              </strong>{" "}
              qualifies for contractor rates on your proforma.
            </span>
          </div>
          <button
            type="button"
            onClick={() => setQuantity(product.bulkMinQty)}
            className="btn btn-dark btn-sm h-9 shrink-0 font-mono text-xs"
          >
            Set {product.bulkMinQty}
          </button>
        </div>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-white p-4 shadow-soft">
        <div>
          <label htmlFor="detail-qty" className="label">
            Quantity ({product.unit})
          </label>
          <div className="mt-2 inline-flex h-12 items-center rounded-full border border-line bg-concrete/60 p-1">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label="Decrease quantity"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-ink transition-colors hover:bg-white"
            >
              <Minus className="h-4 w-4" />
            </button>
            <input
              id="detail-qty"
              type="number"
              min={1}
              max={9999}
              value={quantity}
              onChange={(e) => handleQtyChange(e.target.value)}
              className="w-20 bg-transparent text-center font-mono text-base font-bold tabular-nums text-ink focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.min(9999, q + 1))}
              aria-label="Increase quantity"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-ink transition-colors hover:bg-white"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="text-left sm:text-right">
          <span className="eyebrow text-muted">Proforma pricing</span>
          <p className="mt-1 text-xs text-muted">Itemised in RWF with EBM VAT</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => {
            addItem(product.id, quantity);
            router.push("/quote");
          }}
          className="btn btn-primary"
        >
          Request a quote
          <ArrowRight className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={() => {
            addItem(product.id, quantity);
            openDrawer();
          }}
          className="btn btn-dark"
        >
          <ShoppingBag className="h-4 w-4" />
          Add to quote list
        </button>

        <a
          href={directWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-whatsapp"
        >
          <MessageCircle className="h-4 w-4" />
          Order on WhatsApp
        </a>

        <button
          type="button"
          onClick={() => window.print()}
          className="btn btn-outline"
        >
          <Printer className="h-4 w-4" />
          Print spec sheet
        </button>
      </div>
    </div>
  );
}
