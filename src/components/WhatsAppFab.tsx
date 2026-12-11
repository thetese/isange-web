"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/site-config";

const SHOW_AFTER_SCROLL_PX = 480;
/** Pages that already surface a prominent WhatsApp action in their own layout. */
const HIDDEN_ON = ["/quote"];

/**
 * Compact floating WhatsApp shortcut (desktop only — mobile has the bottom action bar).
 * Appears only after the user scrolls, so it never covers hero controls or
 * above-the-fold primary actions, and collapses to an icon to minimise overlap.
 */
export function WhatsAppFab() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > SHOW_AFTER_SCROLL_PX);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  if (HIDDEN_ON.some((path) => pathname.startsWith(path))) {
    return null;
  }

  const whatsappHref = buildWhatsAppUrl(
    "Hello Isange Hardware, I would like to inquire about material availability and pricing.",
  );

  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Isange Hardware on WhatsApp"
      title="WhatsApp sales desk"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={`group fixed bottom-4 right-4 z-30 hidden h-11 min-w-11 items-center justify-center overflow-hidden rounded-full border border-whatsapp-dark bg-whatsapp px-3 text-white shadow-card-hover transition-all duration-200 hover:bg-whatsapp-dark md:inline-flex print:hidden ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <MessageCircle className="h-5 w-5 shrink-0" />
      <span className="max-w-0 whitespace-nowrap font-display text-[13px] font-semibold opacity-0 transition-all duration-200 group-hover:ml-2 group-hover:max-w-32 group-focus-visible:ml-2 group-hover:opacity-100 group-focus-visible:max-w-32 group-focus-visible:opacity-100">
        WhatsApp Desk
      </span>
    </a>
  );
}
