"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  ChevronDown,
  ClipboardList,
  Clock,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import { Logo } from "@/components/Logo";
import { SearchBar } from "@/components/SearchBar";
import { CATEGORIES, getProductsByCategory } from "@/data/products";
import { useQuoteCart } from "@/context/QuoteCartContext";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/lib/site-config";

const NAV_LINKS = [
  { href: "/catalog", label: "Catalog" },
  { href: "/#applications", label: "Applications" },
  { href: "/#calculators", label: "Calculators" },
  { href: "/quote", label: "BOQ Quote" },
  { href: "/#contact", label: "Contact" },
];

const CATEGORY_COUNTS = new Map(
  CATEGORIES.map((category) => [category.slug, getProductsByCategory(category.slug).length]),
);

export function Header() {
  const pathname = usePathname();
  const { distinctItems, totalUnits, openDrawer } = useQuoteCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const closeTimer = useRef<number | null>(null);
  const hoverOpenedAt = useRef<number>(0);

  const whatsappHref = buildWhatsAppUrl(
    "Hello Isange Hardware, I would like to inquire about hardware supplies and pricing.",
  );

  useEffect(() => {
    setMegaOpen(false);
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMegaOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileMenuOpen]);

  const openMega = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setMegaOpen((prev) => {
      if (!prev) hoverOpenedAt.current = Date.now();
      return true;
    });
  };
  const scheduleCloseMega = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setMegaOpen(false), 140);
  };
  const toggleMegaOnClick = () => {
    if (megaOpen && Date.now() - hoverOpenedAt.current < 350) {
      return;
    }
    setMegaOpen((open) => !open);
  };

  const quoteCount = distinctItems > 0 ? totalUnits : 0;

  return (
    <>
      {/* Desktop Trade Bar */}
      <div className="hidden bg-ink text-white/80 md:block print:hidden">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between gap-4 px-4 text-xs sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 truncate">
            <span className="inline-flex items-center gap-1.5 truncate">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-white/55" />
              {SITE_CONFIG.landmark}
            </span>
            <span className="hidden text-white/30 lg:inline">|</span>
            <span className="hidden truncate text-white/70 lg:inline">
              {SITE_CONFIG.deliveryNote}
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-5">
            <span className="hidden items-center gap-1.5 xl:inline-flex text-white/75">
              <Clock className="h-3.5 w-3.5 text-white/55" />
              {SITE_CONFIG.hoursWeekday}
            </span>
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center gap-1.5 font-mono font-semibold text-white transition-colors hover:underline"
            >
              <Phone className="h-3.5 w-3.5 text-brand-bright" />
              {SITE_CONFIG.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-line bg-white print:hidden">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6 md:h-[74px] lg:px-8">
          <Link href="/" aria-label="Isange Hardware home" className="shrink-0">
            <Logo variant="dark" />
          </Link>

          {/* Primary Navigation */}
          <nav aria-label="Primary" className="ml-4 hidden items-center gap-1 lg:flex">
            <div
              className="relative"
              onMouseEnter={openMega}
              onMouseLeave={scheduleCloseMega}
            >
              <button
                type="button"
                onClick={toggleMegaOnClick}
                aria-expanded={megaOpen}
                aria-controls="departments-menu"
                className={`inline-flex h-9 cursor-pointer items-center gap-1 rounded-md px-3 text-sm font-semibold transition-colors ${
                  megaOpen ? "bg-concrete text-ink" : "text-ink/85 hover:bg-concrete/70 hover:text-ink"
                }`}
              >
                Departments
                <ChevronDown
                  className={`h-4 w-4 text-muted transition-transform duration-150 ${megaOpen ? "rotate-180" : ""}`}
                />
              </button>

              {megaOpen ? (
                <div
                  id="departments-menu"
                  className="absolute left-0 top-full z-50 w-[680px] pt-2.5 animate-fade-in"
                >
                  <div className="overflow-hidden rounded-lg border border-line bg-white shadow-card-hover">
                    <div className="grid grid-cols-2 divide-x divide-y divide-line">
                      {CATEGORIES.map((category) => (
                        <Link
                          key={category.slug}
                          href={`/catalog?category=${category.slug}`}
                          onClick={() => setMegaOpen(false)}
                          className="group flex items-center gap-3.5 p-3.5 transition-colors hover:bg-paper"
                        >
                          <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded bg-concrete">
                            <Image
                              src={category.image}
                              alt=""
                              fill
                              sizes="48px"
                              className="object-cover"
                            />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="flex items-center justify-between gap-2">
                              <span className="truncate font-display text-sm font-bold text-ink group-hover:text-brand">
                                {category.title}
                              </span>
                              <span className="shrink-0 font-mono text-[11px] text-muted">
                                {CATEGORY_COUNTS.get(category.slug) ?? 0}
                              </span>
                            </span>
                            <span className="mt-0.5 block truncate text-xs text-muted">
                              {category.tradeNames.rw}
                            </span>
                          </span>
                        </Link>
                      ))}
                    </div>
                    <div className="flex items-center justify-between gap-4 border-t border-line bg-paper px-4 py-3">
                      <p className="text-xs text-muted">
                        Need a consolidated Bill of Quantities (BOQ) proforma?
                      </p>
                      <Link
                        href="/quote"
                        onClick={() => setMegaOpen(false)}
                        className="inline-flex items-center gap-1.5 font-display text-xs font-bold text-brand hover:underline"
                      >
                        Open BOQ quote form
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>

            {NAV_LINKS.map((link) => {
              const isActive = !link.href.includes("#") && pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`inline-flex h-9 items-center rounded-md px-3 text-sm font-semibold transition-colors ${
                    isActive
                      ? "bg-concrete text-brand"
                      : "text-ink/80 hover:bg-concrete/70 hover:text-ink"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="ml-auto flex items-center gap-2.5">
            <SearchBar size="md" variant="light" className="hidden w-60 md:flex xl:w-72" />

            <button
              type="button"
              onClick={openDrawer}
              aria-label={`Open quote list (${distinctItems} items)`}
              className="btn btn-dark btn-sm h-10 gap-2 px-3.5"
            >
              <ClipboardList className="h-4 w-4" />
              <span className="hidden sm:inline">Quote List</span>
              <span
                className={`inline-flex h-5 min-w-5 items-center justify-center rounded px-1.5 font-mono text-[11px] font-bold ${
                  quoteCount > 0 ? "bg-brand text-white" : "bg-white/20 text-white"
                }`}
              >
                {quoteCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-line-strong bg-white text-ink transition-colors hover:bg-concrete lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="border-t border-line/60 px-4 py-2.5 md:hidden">
          <SearchBar size="md" variant="light" />
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen ? (
          <div className="max-h-[calc(100dvh-7.5rem)] overflow-y-auto border-t border-line bg-white lg:hidden">
            <nav aria-label="Mobile" className="divide-y divide-line px-4">
              {[{ href: "/", label: "Home" }, ...NAV_LINKS].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between py-3.5 font-display text-base font-bold text-ink"
                >
                  {link.label}
                  <ArrowRight className="h-4 w-4 text-muted" />
                </Link>
              ))}
            </nav>

            <div className="border-t border-line bg-paper px-4 py-4">
              <p className="eyebrow text-muted">Departments</p>
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                {CATEGORIES.map((category) => (
                  <Link
                    key={category.slug}
                    href={`/catalog?category=${category.slug}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-md border border-line bg-white px-3 py-2.5 text-xs font-semibold text-ink hover:border-ink"
                  >
                    {category.shortLabel}
                  </Link>
                ))}
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <a href={SITE_CONFIG.phoneHref} className="btn btn-dark">
                  <Phone className="h-4 w-4" />
                  Call Counter
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        ) : null}
      </header>
    </>
  );
}
