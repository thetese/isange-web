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
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-line border-l-4 border-l-brand bg-paper px-4 py-3 text-sm text-ink">
          <div className="flex items-start gap-2.5 sm:items-center">
            <Tag className="mt-0.5 h-4 w-4 shrink-0 text-brand sm:mt-0" />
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
            className="btn btn-dark btn-sm shrink-0 font-mono text-xs"
          >
            Set {product.bulkMinQty}
          </button>
        </div>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-line bg-paper p-4">
        <div>
          <label htmlFor="detail-qty" className="label">
            Quantity ({product.unit})
          </label>
          <div className="mt-1.5 inline-flex h-11 items-center overflow-hidden rounded-md border border-line-strong bg-white">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label="Decrease quantity"
              className="flex h-full w-10 cursor-pointer items-center justify-center text-ink transition-colors hover:bg-concrete"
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
              className="h-full w-20 border-x border-line bg-white text-center font-mono text-sm font-bold tabular-nums text-ink focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.min(9999, q + 1))}
              aria-label="Increase quantity"
              className="flex h-full w-10 cursor-pointer items-center justify-center text-ink transition-colors hover:bg-concrete"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="text-left sm:text-right">
          <span className="eyebrow text-muted">Proforma Pricing</span>
          <p className="mt-1 text-xs text-muted">Itemised in RWF with EBM VAT</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => {
            addItem(product.id, quantity);
            router.push("/quote");
          }}
          className="btn btn-primary"
        >
          Request a Quote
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
          Add to Quote List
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

        <button type="button" onClick={() => window.print()} className="btn btn-outline">
          <Printer className="h-4 w-4" />
          Print Spec Sheet
        </button>
      </div>
    </div>
  );
}
