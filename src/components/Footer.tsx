import React from "react";
import Link from "next/link";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Logo } from "@/components/Logo";
import { CATEGORIES } from "@/data/products";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/lib/site-config";

const TRADE_LINKS = [
  { href: "/catalog", label: "Full product catalog" },
  { href: "/quote", label: "Contractor BOQ quote" },
  { href: "/#applications", label: "Site applications" },
  { href: "/#calculators", label: "Material calculators" },
  { href: "/#contact", label: "Kigali & upcountry dispatch" },
];

export function Footer() {
  const whatsappHref = buildWhatsAppUrl(
    "Hello Isange Hardware, I would like to inquire about hardware supplies and pricing.",
  );

  return (
    <footer className="border-t-4 border-brand bg-ink text-white/75 print:hidden">
      {/* Direct Trade Counter Bar */}
      <div className="border-b border-white/12">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-9 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div>
            <p className="eyebrow text-white/55">Gisozi Trade Counter</p>
            <h2 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
              Need materials on site today?
            </h2>
            <p className="mt-1 text-sm text-white/70">{SITE_CONFIG.deliveryNote}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={SITE_CONFIG.phoneHref} className="btn btn-primary">
              <Phone className="h-4 w-4" />
              <span className="font-mono">{SITE_CONFIG.phoneDisplay}</span>
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Sales Desk
            </a>
          </div>
        </div>
      </div>

      {/* Directory Grid */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-10 lg:grid-cols-12">
          <div className="col-span-2 space-y-4 lg:col-span-4">
            <Logo variant="light" />
            <p className="max-w-sm text-sm leading-relaxed text-white/65">
              {SITE_CONFIG.legalName} supplies structural cement, deformed steel rebar, power tools,
              plumbing systems, electrical gear, and finishes from Gisozi, Kigali.
            </p>
          </div>

          <div className="space-y-3.5 lg:col-span-3">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-white/50">
              Departments
            </h3>
            <ul className="space-y-2.5 text-sm">
              {CATEGORIES.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/catalog?category=${category.slug}`}
                    className="text-white/75 transition-colors hover:text-white"
                  >
                    {category.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3.5 lg:col-span-2">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-white/50">
              Trade &amp; Orders
            </h3>
            <ul className="space-y-2.5 text-sm">
              {TRADE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/75 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 space-y-3.5 sm:col-span-1 lg:col-span-3">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-white/50">
              Gisozi Depot
            </h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-white/50" />
                <span>
                  {SITE_CONFIG.location}
                  <span className="block text-xs text-white/55">{SITE_CONFIG.landmark}</span>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-white/50" />
                <div>
                  <a href={SITE_CONFIG.phoneHref} className="block font-mono hover:text-white">
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                  <a
                    href={SITE_CONFIG.secondaryPhoneHref}
                    className="block font-mono text-xs text-white/60 hover:text-white"
                  >
                    {SITE_CONFIG.secondaryPhoneDisplay}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-white/50" />
                <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-white">
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-white/50" />
                <span>
                  {SITE_CONFIG.hoursWeekday}
                  <span className="block text-xs text-white/55">{SITE_CONFIG.hoursSunday}</span>
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-white/55 sm:flex-row sm:px-6 md:pr-20 lg:px-8 lg:pr-20">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.legalName}. All rights reserved.
          </p>
          <p>Itemised RWF pricing on request · Official EBM VAT invoices &amp; proformas.</p>
        </div>
      </div>
    </footer>
  );
}
