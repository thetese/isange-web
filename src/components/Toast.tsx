"use client";

import React from "react";
import { CheckCircle2, X } from "lucide-react";
import { useQuoteCart } from "@/context/QuoteCartContext";

export function Toast() {
  const { toastMessage, dismissToast, openDrawer, isDrawerOpen } = useQuoteCart();

  if (!toastMessage || isDrawerOpen) {
    return null;
  }

  return (
    <div className="fixed bottom-20 left-4 right-4 z-50 max-w-sm sm:left-auto md:bottom-24 print:hidden">
      <div className="flex items-center gap-3 border-l-4 border-brand bg-ink px-4 py-3 text-sm text-white shadow-hard-brand animate-fade-in">
        <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-bright" />
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium leading-snug text-white">{toastMessage}</p>
          <button
            type="button"
            onClick={() => {
              dismissToast();
              openDrawer();
            }}
            className="mt-1 text-xs font-semibold text-brand-bright hover:text-white hover:underline cursor-pointer"
          >
            Open Quote List →
          </button>
        </div>
        <button
          type="button"
          onClick={dismissToast}
          aria-label="Dismiss notification"
          className="p-1 text-white/60 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
