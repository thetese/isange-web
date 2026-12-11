"use client";

import React from "react";
import { ClipboardList, MessageCircle, Phone } from "lucide-react";
import { useQuoteCart } from "@/context/QuoteCartContext";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/lib/site-config";

export function MobileActionBar() {
  const { distinctItems, openDrawer } = useQuoteCart();
  const whatsappHref = buildWhatsAppUrl(
    "Hello Isange Hardware, I would like to inquire about hardware supplies and pricing.",
  );
  const count = distinctItems;

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-white/15 bg-ink pb-[env(safe-area-inset-bottom)] md:hidden print:hidden">
      <div className="grid h-15 grid-cols-3 divide-x divide-white/12">
        <a
          href={SITE_CONFIG.phoneHref}
          className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold text-white transition-colors hover:bg-steel"
        >
          <Phone className="h-4 w-4 text-white/85" />
          <span>Call</span>
        </a>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold text-white transition-colors hover:bg-steel"
        >
          <MessageCircle className="h-4 w-4 text-emerald-400" />
          <span>WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={openDrawer}
          aria-label={`Open quote list (${count} ${count === 1 ? "item" : "items"})`}
          className="flex cursor-pointer flex-col items-center justify-center gap-0.5 bg-brand text-[11px] font-semibold text-white transition-colors hover:bg-brand-dark"
        >
          <span className="inline-flex items-center gap-1.5">
            <ClipboardList className="h-4 w-4" />
            <span className="font-mono text-xs font-bold">{count}</span>
          </span>
          <span>Quote List</span>
        </button>
      </div>
    </div>
  );
}
