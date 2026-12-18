"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { ClipboardList, MessageCircle, Phone } from "lucide-react";
import { useQuoteCart } from "@/context/QuoteCartContext";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/lib/site-config";

const HIDDEN_ON = ["/quote"];

export function MobileActionBar() {
  const pathname = usePathname();
  const { distinctItems, openDrawer } = useQuoteCart();

  if (HIDDEN_ON.some((path) => pathname.startsWith(path))) {
    return null;
  }

  const whatsappHref = buildWhatsAppUrl(
    "Hello Isange Hardware, I would like to inquire about hardware supplies and pricing.",
  );
  const count = distinctItems;

  return (
    <div className="pointer-events-none fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-30 mx-auto max-w-md md:hidden print:hidden">
      <nav
        aria-label="Quick actions"
        className="pointer-events-auto grid grid-cols-3 gap-1.5 rounded-2xl border border-line-strong/80 bg-white/95 p-1.5 shadow-[0_10px_28px_-6px_rgba(0,21,61,0.22)] backdrop-blur-md"
      >
        <a
          href={SITE_CONFIG.phoneHref}
          className="flex h-11 items-center justify-center gap-1.5 rounded-xl bg-paper px-2.5 text-xs font-semibold text-ink transition-colors hover:bg-concrete active:scale-[0.98]"
        >
          <Phone className="h-4 w-4 shrink-0 text-ink" />
          <span>Call</span>
        </a>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-11 items-center justify-center gap-1.5 rounded-xl bg-emerald-50 px-2.5 text-xs font-semibold text-emerald-800 transition-colors hover:bg-emerald-100 active:scale-[0.98]"
        >
          <MessageCircle className="h-4 w-4 shrink-0 text-emerald-600" />
          <span>WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={openDrawer}
          aria-label={`Open quote list (${count} ${count === 1 ? "item" : "items"})`}
          className="flex h-11 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-ink px-2.5 text-xs font-semibold text-white transition-colors hover:bg-steel active:scale-[0.98]"
        >
          <ClipboardList className="h-4 w-4 shrink-0 text-white/90" />
          <span>Quote</span>
          <span
            className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 font-mono text-[11px] font-bold ${
              count > 0 ? "bg-brand text-white" : "bg-white/15 text-white"
            }`}
          >
            {count}
          </span>
        </button>
      </nav>
    </div>
  );
}
