"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ClipboardList,
  Clock,
  Menu,
  MessageCircle,
  Phone,
  Truck,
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
  const [scrolled, setScrolled] = useState(false);
  const megaRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | null>(null);
  const hoverOpenedAt = useRef<number>(0);

  const whatsappHref = buildWhatsAppUrl(
    "Hello Isange Hardware, I would like to inquire about hardware supplies and pricing.",
  );

  // Elevate the header once the page scrolls.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on navigation.
  useEffect(() => {
    setMegaOpen(false);
    setMobileMenuOpen(false);
  }, [pathname]);

  // Escape closes menus; lock scroll while the mobile sheet is open.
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
      {/* Utility bar */}
      <div className="hidden bg-ink text-white/70 md:block print:hidden">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between gap-4 px-4 text-xs sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 truncate">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <Truck className="h-3.5 w-3.5 text-white/50" />
            {SITE_CONFIG.deliveryNote}
          </span>
          <div className="flex shrink-0 items-center gap-5">
            <span className="hidden items-center gap-1.5 lg:inline-flex">
              <Clock className="h-3.5 w-3.5 text-white/50" />
              {SITE_CONFIG.hoursWeekday}
            </span>
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center gap-1.5 font-mono font-medium text-white transition-colors hover:text-brand-bright"
            >
              <Phone className="h-3.5 w-3.5" />
              {SITE_CONFIG.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Sticky glass header */}
      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,box-shadow,border-color] duration-300 print:hidden ${
          scrolled || mobileMenuOpen
            ? "glass border-line/80 shadow-[0_8px_30px_-12px_rgb(6_17_43/0.18)]"
            : "border-transparent bg-paper"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6 md:h-[76px] lg:px-8">
          <Link href="/" aria-label="Isange Hardware home" className="shrink-0 rounded-lg">
            <Logo variant="dark" />
          </Link>

          {/* Desktop navigation */}
          <nav aria-label="Primary" className="ml-4 hidden items-center gap-1 lg:flex">
            <div
              ref={megaRef}
              className="relative"
              onMouseEnter={openMega}
              onMouseLeave={scheduleCloseMega}
            >
              <button
                type="button"
                onClick={toggleMegaOnClick}
                aria-expanded={megaOpen}
                aria-controls="departments-menu"
                className={`inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full px-4 text-sm font-semibold transition-colors ${
                  megaOpen ? "bg-ink text-white" : "text-ink hover:bg-ink/5"
                }`}
              >
                Departments
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${megaOpen ? "rotate-180" : ""}`}
                />
              </button>

              {megaOpen ? (
                <div
                  id="departments-menu"
                  className="absolute left-0 top-full z-50 w-[720px] pt-3 animate-drop-in"
                >
                  <div className="overflow-hidden rounded-3xl border border-line bg-white p-3 shadow-lift">
                    <div className="grid grid-cols-3 gap-2">
                      {CATEGORIES.map((category) => (
                        <Link
                          key={category.slug}
                          href={`/catalog?category=${category.slug}`}
                          onClick={() => setMegaOpen(false)}
                          className="group flex items-center gap-3 rounded-2xl p-2.5 transition-colors hover:bg-concrete"
                        >
                          <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-concrete">
                            <Image
                              src={category.image}
                              alt=""
                              fill
                              sizes="56px"
                              className="object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                          </span>
                          <span className="min-w-0">
                            <span className="block truncate font-display text-sm font-bold tracking-tight text-ink">
                              {category.shortLabel}
                            </span>
                            <span className="block truncate text-xs text-muted">
                              {CATEGORY_COUNTS.get(category.slug) ?? 0} lines · {category.tradeNames.rw}
                            </span>
                          </span>
                        </Link>
                      ))}
                    </div>
                    <div className="mt-2 flex items-center justify-between gap-4 rounded-2xl bg-ink px-5 py-4 text-white">
                      <div>
                        <p className="font-display text-sm font-bold">Have a full BOQ?</p>
                        <p className="text-xs text-white/60">
                          One itemised RWF proforma across every department.
                        </p>
                      </div>
                      <Link
                        href="/quote"
                        onClick={() => setMegaOpen(false)}
                        className="btn btn-primary btn-sm shrink-0"
                      >
                        Start a quote
                        <ArrowRight className="h-4 w-4" />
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
                  className={`inline-flex h-10 items-center rounded-full px-4 text-sm font-semibold transition-colors ${
                    isActive ? "bg-ink/5 text-ink" : "text-ink/75 hover:bg-ink/5 hover:text-ink"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <SearchBar size="md" variant="light" className="hidden w-64 md:flex xl:w-80" />

            <button
              type="button"
              onClick={openDrawer}
              aria-label={`Open quote list (${distinctItems} items)`}
              className="btn btn-dark btn-sm h-11 gap-2.5 pl-4 pr-2"
            >
              <ClipboardList className="h-4 w-4" />
              <span className="hidden sm:inline">Quote list</span>
              <span
                className={`inline-flex h-7 min-w-7 items-center justify-center rounded-full px-2 font-mono text-xs font-bold transition-colors ${
                  quoteCount > 0 ? "bg-brand text-white" : "bg-white/15 text-white"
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
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-line bg-white text-ink transition-colors hover:bg-concrete lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile search */}
        <div className="px-4 pb-3 md:hidden">
          <SearchBar size="md" variant="light" />
        </div>

        {/* Mobile / tablet sheet */}
        {mobileMenuOpen ? (
          <div className="max-h-[calc(100dvh-8rem)] overflow-y-auto border-t border-line bg-white animate-drop-in lg:hidden">
            <nav aria-label="Mobile" className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
              <div className="grid gap-1">
                {[{ href: "/", label: "Home" }, ...NAV_LINKS, { href: "/quote", label: "Request a quote" }].map(
                  (link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="group flex items-center justify-between rounded-2xl px-4 py-3.5 font-display text-xl font-bold tracking-tight text-ink transition-colors hover:bg-concrete"
                    >
                      {link.label}
                      <ArrowUpRight className="h-5 w-5 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
                    </Link>
                  ),
                )}
              </div>

              <p className="eyebrow mt-6 px-4 text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                Departments
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {CATEGORIES.map((category) => (
                  <Link
                    key={category.slug}
                    href={`/catalog?category=${category.slug}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="group relative flex h-24 items-end overflow-hidden rounded-2xl bg-ink p-3"
                  >
                    <Image
                      src={category.image}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 50vw, 33vw"
                      className="object-cover opacity-70 transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
                    <span className="relative font-display text-sm font-bold leading-tight text-white">
                      {category.shortLabel}
                    </span>
                  </Link>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 pb-2">
                <a href={SITE_CONFIG.phoneHref} className="btn btn-dark">
                  <Phone className="h-4 w-4" />
                  Call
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
            </nav>
          </div>
        ) : null}
      </header>
    </>
  );
}
