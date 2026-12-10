"use client";

import React from "react";
import { ClipboardList, MessageCircle, Phone } from "lucide-react";
import { useQuoteCart } from "@/context/QuoteCartContext";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/lib/site-config";

export function MobileActionBar() {
  const { distinctItems, totalUnits, openDrawer } = useQuoteCart();
  const whatsappHref = buildWhatsAppUrl(
    "Hello Isange Hardware, I would like to inquire about hardware supplies and pricing.",
  );
  const count = distinctItems > 0 ? totalUnits : 0;

  return (
    <div className="fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-30 md:hidden print:hidden">
      <div className="grid h-16 grid-cols-[1fr_1fr_1.35fr] items-center gap-1 rounded-full glass-dark p-1.5 shadow-[0_20px_40px_-12px_rgb(6_17_43/0.55)] ring-1 ring-white/10">
        <a
          href={SITE_CONFIG.phoneHref}
          className="flex h-full flex-col items-center justify-center gap-0.5 rounded-full text-[11px] font-semibold text-white/90 transition-colors hover:bg-white/10"
        >
          <Phone className="h-[18px] w-[18px]" />
          <span>Call</span>
        </a>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-full flex-col items-center justify-center gap-0.5 rounded-full text-[11px] font-semibold text-white/90 transition-colors hover:bg-white/10"
        >
          <MessageCircle className="h-[18px] w-[18px] text-whatsapp" />
          <span>WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={openDrawer}
          aria-label="Open quote list"
          className="flex h-full cursor-pointer items-center justify-center gap-2 rounded-full bg-brand text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgb(220_10_20/0.7)] transition-colors hover:bg-brand-dark"
        >
          <ClipboardList className="h-[18px] w-[18px]" />
          <span>Quote</span>
          <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-white px-1.5 font-mono text-[11px] font-bold text-brand">
            {count}
          </span>
        </button>
      </div>
    </div>
  );
}
