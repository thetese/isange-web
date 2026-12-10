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
      className="btn btn-whatsapp fixed bottom-5 right-5 z-30 hidden h-10 px-4 text-[13px] shadow-card-hover md:inline-flex print:hidden"
    >
      <MessageCircle className="h-4 w-4" />
      <span>WhatsApp Desk</span>
    </a>
  );
}
