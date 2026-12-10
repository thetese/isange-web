import React from "react";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/site-config";

export function WhatsAppFab() {
  const whatsappHref = buildWhatsAppUrl(
    "Hello Isange Hardware, I would like to inquire about material availability and pricing.",
  );

  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp Isange Hardware"
      className="group fixed bottom-6 right-6 z-30 hidden items-center md:flex print:hidden"
    >
      <span className="mr-3 translate-x-2 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white opacity-0 shadow-lift transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
        Chat with our sales desk
      </span>
      <span className="relative flex h-14 w-14 items-center justify-center">
        <span className="absolute inset-0 rounded-full bg-whatsapp animate-pulse-ring" />
        <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-ink shadow-[0_14px_30px_-8px_rgb(37_211_102/0.8)] transition-transform duration-300 group-hover:scale-105">
          <MessageCircle className="h-6 w-6" />
        </span>
      </span>
    </a>
  );
}
