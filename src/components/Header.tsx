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
import { CATEGORIES } from "@/data/products";
import { useQuoteCart } from "@/context/QuoteCartContext";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/lib/site-config";

const NAV_LINKS = [
  { href: "/catalog", label: "Catalog" },
  { href: "/#calculators", label: "Calculators" },
  { href: "/quote", label: "BOQ Quote" },
  { href: "/#contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const { distinctItems, openDrawer } = useQuoteCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [headerVisible, setHeaderVisible] = useState(true);
  const closeTimer = useRef<number | null>(null);
  const hoverOpenedAt = useRef<number>(0);
  const lastScrollY = useRef<number>(0);
  const headerRef = useRef<HTMLElement | null>(null);

  const whatsappHref = buildWhatsAppUrl(
    "Hello Isange Hardware, I would like to inquire about hardware supplies and pricing.",
  );

  useEffect(() => {
    setMegaOpen(false);
    setMobileMenuOpen(false);
    setHeaderVisible(true);
  }, [pathname]);

  useEffect(() => {
    let ticking = false;
    lastScrollY.current = Math.max(0, window.scrollY);

    const updateOnScroll = () => {
      ticking = false;
      const currentY = Math.max(0, window.scrollY);
      const delta = currentY - lastScrollY.current;

      // Keep header visible near the top, while menus are open, or while typing in search
      const activeEl = document.activeElement;
      const isFocusedInHeader =
        activeEl instanceof HTMLElement && Boolean(headerRef.current?.contains(activeEl));

      if (currentY < 72 || mobileMenuOpen || megaOpen || isFocusedInHeader) {
        setHeaderVisible(true);
        lastScrollY.current = currentY;
        return;
      }

      if (delta > 8 && currentY > 110) {
        setHeaderVisible(false);
        lastScrollY.current = currentY;
      } else if (delta < -6) {
        setHeaderVisible(true);
        lastScrollY.current = currentY;
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateOnScroll);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [mobileMenuOpen, megaOpen]);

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
    closeTimer.current = window.setTimeout(() => setMegaOpen(false), 150);
  };
  const toggleMegaOnClick = () => {
    if (megaOpen && Date.now() - hoverOpenedAt.current < 350) {
      return;
    }
    setMegaOpen((open) => !open);
  };

  const quoteCount = distinctItems;

  return (
    <>
      {/* Desktop Trade Info Strip */}
      <div className="hidden bg-ink text-white/80 md:block print:hidden">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between gap-4 px-4 text-xs sm:px-6 lg:px-8">
          <div className="flex items-center gap-3.5 truncate">
            <span className="inline-flex items-center gap-1.5 truncate">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-white/55" />
              {SITE_CONFIG.landmark}
            </span>
            <span className="hidden text-white/25 lg:inline">|</span>
            <span className="hidden text-white/70 lg:inline">Same-day Kigali dispatch</span>
          </div>

          <div className="flex shrink-0 items-center gap-4">
            <span className="hidden items-center gap-1.5 text-white/75 xl:inline-flex">
              <Clock className="h-3.5 w-3.5 text-white/55" />
              {SITE_CONFIG.hoursWeekday}
            </span>
            <span className="hidden text-white/25 xl:inline">|</span>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-white/85 transition-colors hover:text-white"
            >
              <MessageCircle className="h-3.5 w-3.5 text-emerald-400" />
              WhatsApp
            </a>
            <span className="text-white/25">|</span>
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

      {/* Main Sticky Navigation (Auto-hides on scroll down, reappears on scroll up) */}
      <header
        ref={headerRef}
        className={`sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur-md transition-transform duration-300 ease-out will-change-transform print:hidden ${
          headerVisible || mobileMenuOpen || megaOpen ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-4 sm:px-6 md:h-[72px] lg:px-8">
          <Link href="/" aria-label="Isange Hardware home" className="shrink-0">
            <Logo variant="dark" />
          </Link>

          {/* Primary Desktop Links */}
          <nav aria-label="Primary" className="hidden h-full items-center gap-1 lg:flex">
            <div
              className="relative flex h-full items-center"
              onMouseEnter={openMega}
              onMouseLeave={scheduleCloseMega}
            >
              <button
                type="button"
                onClick={toggleMegaOnClick}
                aria-expanded={megaOpen}
                aria-controls="departments-menu"
                className={`relative inline-flex h-full cursor-pointer items-center gap-1.5 px-3.5 font-display text-sm font-semibold transition-colors ${
                  megaOpen
                    ? "text-brand after:absolute after:inset-x-3 after:bottom-0 after:h-[2px] after:bg-brand"
                    : "text-ink/85 hover:text-ink"
                }`}
              >
                <span>Departments</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 text-muted transition-transform duration-150 ${
                    megaOpen ? "rotate-180 text-brand" : ""
                  }`}
                />
              </button>

              {megaOpen ? (
                <div
                  id="departments-menu"
                  className="absolute left-0 top-full z-50 w-[760px] pt-2 animate-fade-in"
                >
                  <div className="overflow-hidden rounded-lg border border-line bg-white shadow-card-hover">
                    <div className="grid grid-cols-3 divide-x divide-y divide-line">
                      {CATEGORIES.map((category) => (
                        <Link
                          key={category.slug}
                          href={`/catalog?category=${category.slug}`}
                          onClick={() => setMegaOpen(false)}
                          className="group flex flex-col gap-2.5 p-4 transition-colors hover:bg-paper"
                        >
                          <div className="flex items-center gap-3">
                            <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded border border-line bg-concrete">
                              <Image
                                src={category.image}
                                alt=""
                                fill
                                sizes="44px"
                                className="object-cover"
                              />
                            </span>
                            <div className="min-w-0">
                              <p className="truncate font-display text-sm font-bold text-ink group-hover:text-brand">
                                {category.shortLabel}
                              </p>
                              <p className="line-clamp-2 text-[11px] leading-snug text-muted">
                                {category.tradeNames.fr}
                              </p>
                            </div>
                          </div>
                          <p className="line-clamp-2 text-xs leading-snug text-muted">
                            {category.tradeNames.rw}
                          </p>
                        </Link>
                      ))}
                    </div>

                    <div className="flex items-center justify-between gap-4 border-t border-line bg-paper px-5 py-3.5">
                      <div className="flex items-center gap-5 text-xs font-semibold text-ink">
                        <Link
                          href="/catalog"
                          onClick={() => setMegaOpen(false)}
                          className="hover:text-brand"
                        >
                          Full Catalog
                        </Link>
                        <Link
                          href="/#applications"
                          onClick={() => setMegaOpen(false)}
                          className="text-muted hover:text-ink"
                        >
                          By Build Phase
                        </Link>
                        <Link
                          href="/#calculators"
                          onClick={() => setMegaOpen(false)}
                          className="text-muted hover:text-ink"
                        >
                          Material Calculators
                        </Link>
                      </div>
                      <Link
                        href="/quote"
                        onClick={() => setMegaOpen(false)}
                        className="btn btn-primary btn-sm"
                      >
                        Open BOQ Quote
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
                  className={`relative inline-flex h-full items-center px-3.5 font-display text-sm font-semibold transition-colors ${
                    isActive
                      ? "text-brand after:absolute after:inset-x-3 after:bottom-0 after:h-[2px] after:bg-brand"
                      : "text-ink/80 hover:text-ink"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Search & Quote Actions */}
          <div className="ml-auto flex items-center gap-3">
            <SearchBar size="md" variant="light" className="hidden w-64 md:flex xl:w-80" />

            <button
              type="button"
              onClick={openDrawer}
              aria-label={`Open quote list (${distinctItems} ${distinctItems === 1 ? "item" : "items"})`}
              className="btn btn-dark btn-sm h-10 gap-2.5 px-3.5"
            >
              <ClipboardList className="h-4 w-4 text-white/85" />
              <span className="hidden sm:inline">Quote List</span>
              <span
                className={`inline-flex h-5 min-w-5 items-center justify-center rounded px-1.5 font-mono text-[11px] font-bold ${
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
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-line-strong bg-white text-ink transition-colors hover:bg-paper lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="border-t border-line/70 px-4 py-2.5 md:hidden">
          <SearchBar size="md" variant="light" />
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen ? (
          <div className="max-h-[calc(100dvh-7.5rem)] overflow-y-auto border-t border-line bg-white lg:hidden">
            <nav aria-label="Mobile" className="divide-y divide-line px-4">
              {[{ href: "/", label: "Home" }, ...NAV_LINKS].map((link) => {
                const isActive = !link.href.includes("#") && pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between py-3.5 font-display text-base font-bold ${
                      isActive ? "text-brand" : "text-ink"
                    }`}
                  >
                    {link.label}
                    <ArrowRight className="h-4 w-4 text-muted" />
                  </Link>
                );
              })}
            </nav>

            <div className="border-t border-line bg-paper px-4 py-4">
              <p className="eyebrow text-muted">Departments</p>
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                {CATEGORIES.map((category) => (
                  <Link
                    key={category.slug}
                    href={`/catalog?category=${category.slug}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center rounded-md border border-line bg-white px-3 py-2.5 text-xs font-semibold text-ink hover:border-ink"
                  >
                    <span className="truncate">{category.shortLabel}</span>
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
