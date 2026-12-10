"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ClipboardList,
  MessageCircle,
  Minus,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import { useQuoteCart } from "@/context/QuoteCartContext";
import { buildWhatsAppUrl } from "@/lib/site-config";

export function QuoteDrawer() {
  const {
    resolvedItems,
    totalUnits,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    clearCart,
    buildCartWhatsAppMessage,
  } = useQuoteCart();

  useEffect(() => {
    if (!isDrawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeDrawer();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) {
    return null;
  }

  const whatsappUrl = buildWhatsAppUrl(buildCartWhatsAppMessage());

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end print:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Quote list drawer"
    >
      <button
        type="button"
        onClick={closeDrawer}
        aria-label="Close quote list"
        className="fixed inset-0 cursor-pointer bg-ink/50 backdrop-blur-sm animate-fade-in"
      />

      <div className="relative z-10 m-0 flex h-full w-full max-w-md flex-col overflow-hidden bg-paper shadow-2xl animate-slide-in-right sm:m-3 sm:h-[calc(100%-1.5rem)] sm:rounded-[1.75rem]">
        {/* Header */}
        <div className="relative overflow-hidden bg-ink px-5 py-5 text-white">
          <div className="pointer-events-none absolute -right-10 -top-16 h-40 w-40 rounded-full bg-brand/40 blur-3xl" />
          <div className="relative flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand text-white shadow-hard-brand">
                <ClipboardList className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-display text-lg font-bold tracking-tight text-white">
                  Your quote list
                </h2>
                <p className="font-mono text-[11px] text-white/60">
                  {resolvedItems.length} {resolvedItems.length === 1 ? "line item" : "line items"} ·{" "}
                  {totalUnits} {totalUnits === 1 ? "unit" : "units"}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={closeDrawer}
              aria-label="Close drawer"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white/80 transition-colors hover:bg-white/20 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-4 py-4">
          {resolvedItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center px-4 py-12 text-center">
              <div className="relative mb-5">
                <div className="absolute inset-0 rounded-3xl bg-brand/20 blur-xl" />
                <div className="relative flex h-16 w-16 items-center justify-center rounded-3xl bg-ink text-white">
                  <ClipboardList className="h-7 w-7" />
                </div>
              </div>
              <h3 className="font-display text-xl font-bold tracking-tight text-ink">
                Your quote list is empty
              </h3>
              <p className="mt-2 max-w-xs text-sm text-muted">
                Add cement, steel, tools or finishing supplies to build your schedule and request an
                itemised RWF proforma.
              </p>
              <Link href="/catalog" onClick={closeDrawer} className="btn btn-primary mt-6">
                Browse catalog
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <ul className="space-y-2.5">
              {resolvedItems.map((item) => (
                <li
                  key={item.product.id}
                  className="rounded-2xl border border-line bg-white p-3 shadow-soft"
                >
                  <div className="flex gap-3">
                    <Link
                      href={`/product/${item.product.slug}`}
                      onClick={closeDrawer}
                      className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-concrete"
                    >
                      <Image
                        src={item.product.image}
                        alt={item.product.name}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </Link>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/product/${item.product.slug}`}
                          onClick={closeDrawer}
                          className="line-clamp-2 text-sm font-semibold leading-snug text-ink transition-colors hover:text-brand"
                        >
                          {item.product.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeItem(item.product.id)}
                          aria-label={`Remove ${item.product.name}`}
                          className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted transition-colors hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <p className="mt-0.5 font-mono text-[11px] text-muted">
                        {item.product.sku} · per {item.product.unit}
                      </p>

                      <div className="mt-2 flex items-center justify-between">
                        <div className="inline-flex h-9 items-center rounded-full border border-line bg-concrete/60 p-0.5">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            aria-label="Decrease quantity"
                            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-ink transition-colors hover:bg-white"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="flex min-w-[2.25rem] items-center justify-center font-mono text-xs font-bold text-ink">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            aria-label="Increase quantity"
                            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-ink transition-colors hover:bg-white"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <span className="font-mono text-[11px] font-medium text-muted">
                          {item.quantity} × {item.product.unit}
                        </span>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {resolvedItems.length > 0 ? (
          <div className="space-y-3 border-t border-line bg-white px-5 py-5">
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold text-ink">
                {resolvedItems.length} {resolvedItems.length === 1 ? "line" : "lines"} · {totalUnits}{" "}
                {totalUnits === 1 ? "unit" : "units"}
              </span>
              <span className="text-xs text-muted">Pricing on your proforma</span>
            </div>

            <div className="grid grid-cols-1 gap-2">
              <Link href="/quote" onClick={closeDrawer} className="btn btn-primary w-full">
                Complete official quote request
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp w-full"
              >
                <MessageCircle className="h-4 w-4" />
                Send list on WhatsApp
              </a>
            </div>

            <div className="flex items-center justify-between pt-0.5">
              <button
                type="button"
                onClick={clearCart}
                className="cursor-pointer text-xs font-medium text-muted transition-colors hover:text-red-600"
              >
                Clear quote list
              </button>
              <span className="text-[11px] text-muted">Excl. site delivery fee</span>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
