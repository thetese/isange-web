"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ClipboardList, Menu, MessageCircle, Phone, X } from "lucide-react";
import { Logo } from "@/components/Logo";
import { SearchBar } from "@/components/SearchBar";
import { CATEGORIES } from "@/data/products";
import { useQuoteCart } from "@/context/QuoteCartContext";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/lib/site-config";

const NAV_LINKS = [
  { href: "/catalog", label: "Catalog" },
  { href: "/#applications", label: "Applications" },
  { href: "/#calculators", label: "Calculators" },
  { href: "/quote", label: "Request a Quote" },
  { href: "/#contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const { distinctItems, totalUnits, openDrawer } = useQuoteCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const whatsappHref = buildWhatsAppUrl(
    "Hello Isange Hardware, I would like to inquire about hardware supplies and pricing.",
  );

  return (
    <>
      {/* Non-sticky Desktop Utility Bar (Isange Red) */}
      <div className="hidden md:block bg-brand text-white print:hidden">
        <div className="mx-auto flex h-8 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 text-[11px] font-semibold uppercase tracking-wide">
          <span className="truncate">{SITE_CONFIG.deliveryNote}</span>
          <div className="flex items-center gap-4 shrink-0">
            <span className="text-white/90">{SITE_CONFIG.hoursWeekday}</span>
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center gap-1.5 font-mono font-bold text-white hover:underline"
            >
              <Phone className="h-3 w-3" />
              <span>{SITE_CONFIG.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Sticky Brand Header */}
      <header className="sticky top-0 z-40 bg-white text-ink border-b-2 border-ink print:hidden">
        {/* Row 1: Crisp White Band with Official Logo, Search (desktop), Quote & Menu Toggle */}
        <div className="mx-auto flex h-16 md:h-[72px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            onClick={() => setMobileMenuOpen(false)}
          >
            <Logo variant="dark" />
          </Link>

          <SearchBar size="md" variant="light" className="hidden md:flex flex-1 max-w-xl mx-6" />

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openDrawer}
              aria-label={`Open quote list (${distinctItems} items)`}
              className="btn btn-primary btn-sm"
            >
              <ClipboardList className="h-4 w-4" />
              <span className="hidden sm:inline">Quote</span>
              <span className="inline-flex min-w-6 items-center justify-center bg-ink px-1.5 py-0.5 font-mono text-xs font-bold text-white">
                {distinctItems > 0 ? totalUnits : 0}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              className="flex md:hidden h-10 w-10 items-center justify-center border-2 border-ink text-ink hover:bg-ink hover:text-white transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Row 2 Desktop Nav (Deep Logo Navy) */}
        <div className="hidden md:block bg-ink text-white">
          <div className="mx-auto flex h-11 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
            <nav aria-label="Primary" className="flex items-center gap-7">
              {NAV_LINKS.map((link) => {
                const isActive = !link.href.includes("#") && pathname.startsWith(link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`font-display text-sm font-bold uppercase tracking-wider transition-colors ${
                      isActive
                        ? "relative text-white after:absolute after:inset-x-0 after:-bottom-[13px] after:h-[3px] after:bg-brand"
                        : "text-white/75 hover:text-white"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <Link
              href="/quote"
              className="font-display text-sm font-bold uppercase tracking-wider text-brand-bright hover:text-white transition-colors"
            >
              Request a quote →
            </Link>
          </div>
        </div>

        {/* Row 2 Mobile Search */}
        <div className="md:hidden px-4 pb-3">
          <SearchBar size="md" variant="light" />
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen ? (
          <div className="md:hidden border-t-2 border-brand bg-ink text-white max-h-[calc(100dvh-7.5rem)] overflow-y-auto animate-fade-in">
            <nav aria-label="Mobile">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="block border-b border-white/10 px-4 py-4 font-display text-xl font-bold uppercase text-white hover:bg-steel"
              >
                Home
              </Link>
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block border-b border-white/10 px-4 py-4 font-display text-xl font-bold uppercase text-white hover:bg-steel"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="border-b border-white/10 px-4 py-4">
              <p className="eyebrow text-white/65 mb-2">
                <span className="h-2.5 w-2.5 bg-brand" />
                Departments
              </p>
              <div className="grid grid-cols-1 divide-y divide-white/10">
                {CATEGORIES.map((category) => (
                  <Link
                    key={category.slug}
                    href={`/catalog?category=${category.slug}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-3 text-base font-medium text-white/85 hover:text-brand-bright transition-colors"
                  >
                    {category.title}
                  </Link>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 p-4">
              <a
                href={SITE_CONFIG.phoneHref}
                onClick={() => setMobileMenuOpen(false)}
                className="btn btn-primary"
              >
                <Phone className="h-4 w-4" />
                Call
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="btn btn-whatsapp"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
          </div>
        ) : null}
      </header>
    </>
  );
}
