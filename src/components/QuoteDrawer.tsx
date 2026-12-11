"use client";

import React, { useEffect, useRef, useState } from "react";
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
import { SmartImage } from "@/components/SmartImage";
import { Skeleton } from "@/components/ui/Skeleton";
import { useQuoteCart } from "@/context/QuoteCartContext";
import { buildWhatsAppUrl } from "@/lib/site-config";

export function QuoteDrawer() {
  const {
    resolvedItems,
    totalUnits,
    isDrawerOpen,
    isHydrated,
    closeDrawer,
    updateQuantity,
    removeItem,
    clearCart,
    buildCartWhatsAppMessage,
  } = useQuoteCart();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [confirmClear, setConfirmClear] = useState(false);

  useEffect(() => {
    if (!isDrawerOpen) {
      setConfirmClear(false);
      return;
    }
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();
    return () => {
      previouslyFocused?.focus?.();
    };
  }, [isDrawerOpen]);

  useEffect(() => {
    if (!isDrawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeDrawer();
        return;
      }
      // Keep keyboard focus inside the dialog while it is open.
      if (event.key === "Tab" && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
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
        tabIndex={-1}
        className="fixed inset-0 cursor-pointer bg-navy/55 animate-fade-in"
      />

      <div
        ref={panelRef}
        className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-line bg-white shadow-2xl animate-slide-in-right"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 bg-ink px-5 py-4 text-white">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-md bg-brand text-white">
              <ClipboardList className="h-4 w-4" />
            </div>
            <div>
              <h2 className="font-display text-base font-bold text-white">Your Quote List</h2>
              <p className="font-mono text-[11px] text-white/65">
                {resolvedItems.length} {resolvedItems.length === 1 ? "line item" : "line items"} ·{" "}
                {totalUnits} {totalUnits === 1 ? "unit" : "units"}
              </p>
            </div>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeDrawer}
            aria-label="Close drawer"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md text-white/75 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {!isHydrated ? (
            <div className="space-y-4 py-2">
              {Array.from({ length: 2 }).map((_, idx) => (
                <div key={idx} className="flex gap-3.5">
                  <Skeleton className="h-16 w-16 shrink-0 rounded" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-4/5" />
                    <Skeleton className="h-3 w-1/2" />
                    <Skeleton className="h-8 w-28" />
                  </div>
                </div>
              ))}
            </div>
          ) : resolvedItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center px-4 py-12 text-center">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-md bg-concrete text-ink">
                <ClipboardList className="h-6 w-6" />
              </div>
              <h3 className="font-display text-lg font-bold text-ink">Your quote list is empty</h3>
              <p className="mt-1.5 max-w-xs text-sm text-muted">
                Add cement, steel, tools or finishing supplies to build your schedule and request an
                itemised RWF proforma.
              </p>
              <Link href="/catalog" onClick={closeDrawer} className="btn btn-primary mt-5">
                Browse Catalog
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-line">
              {resolvedItems.map((item) => (
                <li key={item.product.id} className="py-4 first:pt-1">
                  <div className="flex gap-3.5">
                    <Link
                      href={`/product/${item.product.slug}`}
                      onClick={closeDrawer}
                      className="relative h-16 w-16 shrink-0 overflow-hidden rounded border border-line bg-concrete"
                    >
                      <SmartImage
                        src={item.product.image}
                        alt={item.product.name}
                        fill
                        eager
                        sizes="64px"
                        className="object-cover"
                      />
                    </Link>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/product/${item.product.slug}`}
                          onClick={closeDrawer}
                          className="line-clamp-3 text-sm font-semibold leading-snug text-ink hover:text-brand"
                          title={item.product.name}
                        >
                          {item.product.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeItem(item.product.id)}
                          aria-label={`Remove ${item.product.name}`}
                          className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded text-muted transition-colors hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <p className="mt-0.5 font-mono text-[11px] text-muted">{item.product.sku}</p>

                      <div className="mt-2.5 flex items-center justify-between">
                        <div className="inline-flex h-8 items-center overflow-hidden rounded border border-line-strong bg-white">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            aria-label={
                              item.quantity === 1
                                ? `Remove ${item.product.name}`
                                : `Decrease ${item.product.name} quantity`
                            }
                            className="flex h-full w-9 cursor-pointer items-center justify-center text-ink transition-colors hover:bg-concrete"
                          >
                            {item.quantity === 1 ? (
                              <Trash2 className="h-3.5 w-3.5 text-muted" />
                            ) : (
                              <Minus className="h-3.5 w-3.5" />
                            )}
                          </button>
                          <span className="flex h-full min-w-10 items-center justify-center border-x border-line px-1 font-mono text-xs font-bold tabular-nums text-ink">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            aria-label={`Increase ${item.product.name} quantity`}
                            className="flex h-full w-9 cursor-pointer items-center justify-center text-ink transition-colors hover:bg-concrete"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <span className="font-mono text-[11px] text-muted">per {item.product.unit}</span>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {resolvedItems.length > 0 ? (
          <div className="space-y-3 border-t border-line bg-paper px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono font-semibold text-ink">
                {resolvedItems.length} {resolvedItems.length === 1 ? "line" : "lines"} · {totalUnits}{" "}
                {totalUnits === 1 ? "unit" : "units"}
              </span>
              <span className="text-muted">Itemised RWF pricing on proforma</span>
            </div>

            <div className="grid grid-cols-1 gap-2">
              <Link href="/quote" onClick={closeDrawer} className="btn btn-primary w-full">
                Complete Official Quote Request
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp w-full"
              >
                <MessageCircle className="h-4 w-4" />
                Send List on WhatsApp
              </a>
            </div>

            <div className="flex min-h-7 items-center justify-between pt-0.5 text-xs">
              {confirmClear ? (
                <span className="inline-flex items-center gap-2">
                  <span className="font-medium text-ink">Remove all items?</span>
                  <button
                    type="button"
                    onClick={() => {
                      clearCart();
                      setConfirmClear(false);
                    }}
                    className="cursor-pointer rounded bg-red-600 px-2 py-1 font-semibold text-white transition-colors hover:bg-red-700"
                  >
                    Yes, clear
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmClear(false)}
                    className="cursor-pointer rounded px-2 py-1 font-medium text-muted transition-colors hover:bg-concrete hover:text-ink"
                  >
                    Cancel
                  </button>
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmClear(true)}
                  className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-muted transition-colors hover:text-red-600"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Clear Quote List
                </button>
              )}
              <span className="text-[11px] text-muted">Excl. site delivery fee</span>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
