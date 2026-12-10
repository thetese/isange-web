import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Logo } from "@/components/Logo";
import { CATEGORIES } from "@/data/products";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/lib/site-config";

const TRADE_LINKS = [
  { href: "/catalog", label: "Full product catalog" },
  { href: "/quote", label: "Contractor BOQ quote" },
  { href: "/#applications", label: "Applications" },
  { href: "/#calculators", label: "Material calculators" },
  { href: "/#contact", label: "Kigali & upcountry dispatch" },
];

export function Footer() {
  const whatsappHref = buildWhatsAppUrl(
    "Hello Isange Hardware, I would like to inquire about hardware supplies and pricing.",
  );

  return (
    <footer className="relative overflow-hidden bg-ink text-white/70 print:hidden">
      {/* Atmosphere */}
      <div className="pointer-events-none absolute inset-0 bg-grid-light mask-fade-b opacity-60" />
      <div className="pointer-events-none absolute -left-40 top-0 h-[420px] w-[420px] rounded-full bg-brand/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[480px] w-[480px] rounded-full bg-graphite/50 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        {/* CTA card */}
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand via-brand-dark to-[#7a0510] p-8 shadow-glow sm:p-12">
          <div className="pointer-events-none absolute inset-0 bg-grid-light opacity-40" />
          <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-ember/40 blur-3xl" />
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow text-white/80">
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
                Gisozi trade desk — open now
              </p>
              <h2 className="mt-3 font-display text-4xl font-extrabold leading-[0.95] tracking-[-0.03em] text-white font-wide sm:text-5xl">
                Need it on site today?
              </h2>
              <p className="mt-3 text-base text-white/80">{SITE_CONFIG.deliveryNote}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a href={SITE_CONFIG.phoneHref} className="btn btn-light btn-lg">
                <Phone className="h-4 w-4" />
                <span className="font-mono text-[15px]">{SITE_CONFIG.phoneDisplay}</span>
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-lg"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp sales desk
              </a>
            </div>
          </div>
        </div>

        {/* Link grid */}
        <div className="grid grid-cols-2 gap-10 py-16 lg:grid-cols-12">
          <div className="col-span-2 space-y-5 lg:col-span-4">
            <Logo variant="light" />
            <p className="max-w-sm text-sm leading-relaxed text-white/60">
              {SITE_CONFIG.legalName} supplies structural building materials, power tools, plumbing
              systems, electrical gear, architectural finishes and steel from Gisozi, Kigali.
            </p>
            <Link
              href="/quote"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-white"
            >
              Request an itemised proforma
              <ArrowRight className="h-4 w-4 text-brand-bright transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="space-y-5 lg:col-span-2">
            <h3 className="eyebrow text-white/45">Departments</h3>
            <ul className="space-y-3 text-sm">
              {CATEGORIES.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/catalog?category=${category.slug}`}
                    className="text-white/70 transition-colors hover:text-white"
                  >
                    {category.shortLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-5 lg:col-span-3">
            <h3 className="eyebrow text-white/45">Trade &amp; orders</h3>
            <ul className="space-y-3 text-sm">
              {TRADE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1 text-white/70 transition-colors hover:text-white"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 space-y-5 sm:col-span-1 lg:col-span-3">
            <h3 className="eyebrow text-white/45">Gisozi depot</h3>
            <ul className="space-y-4 text-sm text-white/75">
              <li className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 ring-1 ring-white/10">
                  <MapPin className="h-4 w-4 text-brand-bright" />
                </span>
                <span>
                  {SITE_CONFIG.location}
                  <span className="block text-xs text-white/50">{SITE_CONFIG.landmark}</span>
                </span>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 ring-1 ring-white/10">
                  <Phone className="h-4 w-4 text-brand-bright" />
                </span>
                <a href={SITE_CONFIG.phoneHref} className="font-mono transition-colors hover:text-white">
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 ring-1 ring-white/10">
                  <Mail className="h-4 w-4 text-brand-bright" />
                </span>
                <a href={`mailto:${SITE_CONFIG.email}`} className="transition-colors hover:text-white">
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 ring-1 ring-white/10">
                  <Clock className="h-4 w-4 text-brand-bright" />
                </span>
                <span>
                  {SITE_CONFIG.hoursWeekday}
                  <span className="block text-xs text-white/50">{SITE_CONFIG.hoursSunday}</span>
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Giant outlined wordmark */}
      <div aria-hidden="true" className="relative select-none overflow-hidden">
        <p className="text-outline -mb-[0.18em] text-center font-display text-[22vw] font-black leading-none tracking-[-0.05em] font-wide lg:text-[17rem]">
          ISANGE
        </p>
      </div>

      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-white/45 sm:flex-row sm:px-6 md:pr-24 lg:px-8 lg:pr-28">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.legalName}. All rights reserved.
          </p>
          <p>Itemised RWF pricing on request · Official EBM VAT invoices &amp; proformas.</p>
        </div>
      </div>
    </footer>
  );
}
