"use client";

import React from "react";
import { ArrowRight, CheckCircle2, X } from "lucide-react";
import { useQuoteCart } from "@/context/QuoteCartContext";

export function Toast() {
  const { toastMessage, dismissToast, openDrawer, isDrawerOpen } = useQuoteCart();

  if (!toastMessage || isDrawerOpen) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 left-4 right-4 z-50 sm:left-auto sm:max-w-sm md:bottom-20 md:right-5 print:hidden"
    >
      <div className="flex items-center gap-3 rounded-md border-l-4 border-brand bg-ink px-4 py-3 text-sm text-white shadow-card-hover animate-fade-in">
        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium leading-snug text-white">{toastMessage}</p>
          <button
            type="button"
            onClick={() => {
              dismissToast();
              openDrawer();
            }}
            className="mt-1 inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-white underline decoration-brand underline-offset-4 hover:text-white/90"
          >
            Open Quote List
            <ArrowRight className="h-3 w-3" />
          </button>
        </div>
        <button
          type="button"
          onClick={dismissToast}
          aria-label="Dismiss notification"
          className="cursor-pointer rounded p-1 text-white/60 transition-colors hover:bg-white/10 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
