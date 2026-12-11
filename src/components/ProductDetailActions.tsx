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

const INVARIANT_UNITS = new Set(["kg", "m", "m²", "m³"]);

/** "box" → "boxes", "box of 25" → "boxes of 25", "sheet (6ft × 2ft)" → "sheets (6ft × 2ft)". */
function pluralizeUnit(unit: string): string {
  const match = unit.match(/^(.*?)(\s+(?:of\b|\().*)?$/);
  const head = match?.[1] ?? unit;
  const tail = match?.[2] ?? "";
  const words = head.split(" ");
  const last = words[words.length - 1];
  if (INVARIANT_UNITS.has(last)) return unit;
  words[words.length - 1] = /(s|x|z|ch|sh)$/.test(last) ? `${last}es` : `${last}s`;
  return `${words.join(" ")}${tail}`;
}

export function ProductDetailActions({ product }: ProductDetailActionsProps) {
  const router = useRouter();
  const { addItem, openDrawer } = useQuoteCart();
  const [quantity, setQuantity] = useState<number>(1);
  // Raw text lets shoppers clear the field and type a new number without it snapping back to 1.
  const [qtyText, setQtyText] = useState<string>("1");

  const directWhatsAppUrl = buildWhatsAppUrl(
    `Hello Isange Hardware, please share current price & availability for:\n- ${product.name} (${product.sku})\n- Quantity: ${quantity} × ${product.unit}`,
  );

  function applyQuantity(next: number) {
    const clamped = Math.min(9999, Math.max(1, next));
    setQuantity(clamped);
    setQtyText(String(clamped));
  }

  function handleQtyChange(rawValue: string) {
    const digitsOnly = rawValue.replace(/\D/g, "").slice(0, 4);
    setQtyText(digitsOnly);
    const parsed = Number.parseInt(digitsOnly, 10);
    if (!Number.isNaN(parsed) && parsed >= 1) {
      setQuantity(Math.min(parsed, 9999));
    }
  }

  function handleQtyBlur() {
    applyQuantity(quantity);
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
                {product.bulkMinQty}+ {pluralizeUnit(product.unit)}
              </strong>{" "}
              qualifies for contractor rates on your proforma.
            </span>
          </div>
          <button
            type="button"
            onClick={() => applyQuantity(product.bulkMinQty)}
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
              onClick={() => applyQuantity(quantity - 1)}
              disabled={quantity <= 1}
              aria-label="Decrease quantity"
              className="flex h-full w-10 cursor-pointer items-center justify-center text-ink transition-colors hover:bg-concrete disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Minus className="h-4 w-4" />
            </button>
            <input
              id="detail-qty"
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              autoComplete="off"
              value={qtyText}
              onChange={(e) => handleQtyChange(e.target.value)}
              onBlur={handleQtyBlur}
              onFocus={(e) => e.target.select()}
              className="h-full w-20 border-x border-line bg-white text-center font-mono text-sm font-bold tabular-nums text-ink focus:bg-paper focus:outline-none"
            />
            <button
              type="button"
              onClick={() => applyQuantity(quantity + 1)}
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
