import React from "react";
import Link from "next/link";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Logo } from "@/components/Logo";
import { CATEGORIES } from "@/data/products";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/lib/site-config";

export function Footer() {
  const whatsappHref = buildWhatsAppUrl(
    "Hello Isange Hardware, I would like to inquire about hardware supplies and pricing.",
  );

  return (
    <footer className="bg-ink text-white/70 print:hidden">
      <div className="h-2 brand-stripes" />

      {/* Trade CTA Band */}
      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div>
            <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl">
              Need it on site today?
            </h2>
            <p className="mt-1 text-sm text-white/70">{SITE_CONFIG.deliveryNote}</p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a href={SITE_CONFIG.phoneHref} className="btn btn-primary">
              <Phone className="h-4 w-4" />
              {SITE_CONFIG.phoneDisplay}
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

      {/* Main Footer Grid */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          <div className="col-span-2 lg:col-span-1 space-y-4">
            <Logo variant="light" />
            <p className="text-sm leading-relaxed text-white/60">
              {SITE_CONFIG.legalName} supplies structural building materials, power tools, plumbing
              systems, electrical gear, architectural finishes, and steel from Gisozi, Kigali.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-brand-bright">
              Departments
            </h3>
            <ul className="space-y-2.5 text-sm">
              {CATEGORIES.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/catalog?category=${category.slug}`}
                    className="text-white/70 hover:text-white transition-colors"
                  >
                    {category.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-brand-bright">
              Trade &amp; Orders
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/catalog" className="text-white/70 hover:text-white transition-colors">
                  Full Product Catalog
                </Link>
              </li>
              <li>
                <Link href="/quote" className="text-white/70 hover:text-white transition-colors">
                  Contractor BOQ Quote Form
                </Link>
              </li>
              <li>
                <Link
                  href="/#applications"
                  className="text-white/70 hover:text-white transition-colors"
                >
                  Applications
                </Link>
              </li>
              <li>
                <Link
                  href="/#calculators"
                  className="text-white/70 hover:text-white transition-colors"
                >
                  Material Calculators
                </Link>
              </li>
              <li>
                <Link
                  href="/#contact"
                  className="text-white/70 hover:text-white transition-colors"
                >
                  Kigali &amp; Upcountry Dispatch
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-1 space-y-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-brand-bright">
              Gisozi Depot
            </h3>
            <ul className="space-y-3 text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-brand-bright mt-0.5" />
                <span>
                  {SITE_CONFIG.location}
                  <span className="block text-xs text-white/55">{SITE_CONFIG.landmark}</span>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-brand-bright" />
                <a href={SITE_CONFIG.phoneHref} className="font-mono hover:text-white transition-colors">
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-brand-bright" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-white transition-colors"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-brand-bright mt-0.5" />
                <span>
                  {SITE_CONFIG.hoursWeekday}
                  <span className="block text-xs text-white/55">{SITE_CONFIG.hoursSunday}</span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-xs text-white/50 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.legalName}. All rights reserved.
          </p>
          <p>Itemised RWF pricing on request • Official EBM VAT invoices &amp; proformas issued.</p>
        </div>
      </div>
    </footer>
  );
}
