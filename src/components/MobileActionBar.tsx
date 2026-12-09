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

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 md:hidden bg-ink border-t-2 border-brand pb-[env(safe-area-inset-bottom)] print:hidden">
      <div className="grid h-16 grid-cols-3 divide-x divide-white/10">
        <a
          href={SITE_CONFIG.phoneHref}
          className="flex flex-col items-center justify-center gap-1 text-[11px] font-bold uppercase tracking-wide text-white hover:bg-steel transition-colors"
        >
          <Phone className="h-5 w-5 text-brand-bright" />
          <span>Call</span>
        </a>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1 text-[11px] font-bold uppercase tracking-wide text-white hover:bg-steel transition-colors"
        >
          <MessageCircle className="h-5 w-5 text-whatsapp" />
          <span>WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={openDrawer}
          aria-label="Open quote list"
          className="flex flex-col items-center justify-center gap-1 text-[11px] font-bold uppercase tracking-wide text-white hover:bg-steel transition-colors cursor-pointer"
        >
          <span className="relative inline-flex">
            <ClipboardList className="h-5 w-5 text-white" />
            <span className="absolute -right-2.5 -top-1.5 flex h-5 min-w-5 items-center justify-center bg-brand px-1 font-mono text-[10px] font-bold text-white">
              {distinctItems > 0 ? totalUnits : 0}
            </span>
          </span>
          <span>Quote List</span>
        </button>
      </div>
    </div>
  );
}
