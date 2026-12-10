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
      className="fixed bottom-24 left-4 right-4 z-50 sm:left-auto sm:max-w-sm md:bottom-24 md:right-6 print:hidden"
    >
      <div className="flex items-center gap-3 rounded-2xl glass-dark p-3 pr-2 text-sm text-white shadow-lift ring-1 ring-white/10 animate-fade-up">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
          <CheckCircle2 className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[13px] font-medium leading-snug text-white">{toastMessage}</p>
          <button
            type="button"
            onClick={() => {
              dismissToast();
              openDrawer();
            }}
            className="mt-0.5 inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-brand-bright transition-colors hover:text-white"
          >
            Open quote list
            <ArrowRight className="h-3 w-3" />
          </button>
        </div>
        <button
          type="button"
          onClick={dismissToast}
          aria-label="Dismiss notification"
          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-white/60 transition-colors hover:bg-white/10 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
