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
      className="hidden md:inline-flex fixed bottom-6 right-6 z-30 h-14 items-center gap-2 border-2 border-ink bg-whatsapp px-5 font-display font-bold uppercase text-ink shadow-hard hover:bg-whatsapp-dark transition-colors print:hidden"
    >
      <MessageCircle className="h-5 w-5" />
      <span>WhatsApp us</span>
    </a>
  );
}
