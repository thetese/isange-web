import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  FileText,
  Layers,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";
import {
  CATEGORIES,
  type CategorySlug,
  getCategoryBySlug,
  getFeaturedProducts,
  getProductsByCategory,
  PRODUCTS,
} from "@/data/products";
import { HeroSearch } from "@/components/HeroSearch";
import { HeroVideo } from "@/components/HeroVideo";
import { MaterialCalculators } from "@/components/MaterialCalculators";
import { ProductCard } from "@/components/ProductCard";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/lib/site-config";

const TRUST_METRICS = [
  { label: "Stocked hardware SKUs", value: `${PRODUCTS.length} Lines`, accent: "Ready at Gisozi" },
  { label: "Gisozi depot dispatch", value: "Same-Day", accent: "Across Kigali" },
  { label: "Itemised BOQ pricing", value: "< 2 Hours", accent: "RWF Proforma" },
  { label: "Collection or delivery", value: "Nationwide", accent: "5-Ton Flatbeds" },
];

const STOCKED_BRANDS = Array.from(new Set(PRODUCTS.map((p) => p.brand))).sort((a, b) =>
  a.localeCompare(b),
);

const APPLICATIONS: Array<{
  num: string;
  title: string;
  tagline: string;
  image: string;
  categories: CategorySlug[];
}> = [
  {
    num: "01",
    title: "Foundations & structure",
    tagline: "Pour the base.",
    image: "/images/prod-cement-42.jpg",
    categories: ["building-materials"],
  },
  {
    num: "02",
    title: "Roofing & steelwork",
    tagline: "Close the roof.",
    image: "/images/yard-u-channels.webp",
    categories: ["steel-fasteners"],
  },
  {
    num: "03",
    title: "Plumbing & electrical fit-out",
    tagline: "Connect the services.",
    image: "/images/cat-electrical.jpg",
    categories: ["plumbing-sanitary", "electrical-lighting"],
  },
  {
    num: "04",
    title: "Finishing & handover",
    tagline: "Finish clean.",
    image: "/images/cat-paint.jpg",
    categories: ["paints-finishes", "power-hand-tools"],
  },
];

const VALUE_PROPS = [
  {
    icon: Layers,
    title: "Complete project consolidation",
    description:
      "Source cement, steel, MEP, tools and finishes from one Gisozi desk on a single itemised proforma.",
  },
  {
    icon: FileText,
    title: "Quotes matched to your spec",
    description:
      "Upload a BOQ spreadsheet, architectural drawing, or handwritten site list — we price every line.",
  },
  {
    icon: Truck,
    title: "Yard pickup or nationwide drops",
    description:
      "Load directly at Gisozi or schedule same-day Kigali pickups and 5-ton flatbed drops upcountry.",
  },
  {
    icon: ShieldCheck,
    title: "Official EBM VAT proformas",
    description:
      "Compliant quotes and EBM invoices issued within 2 business hours for contractors, NGOs and tenders.",
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Send your schedule",
    description:
      "Add catalog lines to your Quote List, attach a BOQ file or drawing, or WhatsApp a photo of your site list.",
  },
  {
    step: "02",
    title: "Receive itemised RWF pricing",
    description:
      "Our Gisozi procurement desk returns current pricing — including bulk contractor rates — within 2 business hours.",
  },
  {
    step: "03",
    title: "Coordinate yard or site delivery",
    description:
      "Approve your proforma and collect at our Gisozi depot or schedule same-day Kigali and next-day upcountry dispatch.",
  },
];

const CONTRACTOR_FAQS = [
  {
    question: "Can I get one quote for items from different departments?",
    answer:
      "Yes. Add everything to your Quote List or BOQ and we issue one consolidated, itemised proforma.",
  },
  {
    question: "Why aren't prices shown online?",
    answer:
      "Cement, steel and imported goods move with supply. We quote current itemised RWF prices — including contractor rates for volume — within 2 business hours.",
  },
  {
    question: "Can I send a BOQ, drawing, or handwritten list?",
    answer: "Yes. Attach it on the quote form, or send it to our WhatsApp sales desk.",
  },
  {
    question: "Do you deliver outside Kigali?",
    answer:
      "Yes — next-day truck dispatch to Musanze, Rubavu, Huye, Rwamagana, Bugesera and other districts.",
  },
  {
    question: "Do you issue formal proformas and EBM VAT invoices?",
    answer: "Yes, for companies, NGOs, institutions and government tenders.",
  },
];

const KIGALI_ZONES = [
  {
    area: "Gasabo (Gisozi, Kimironko, Nyarutarama, Kacyiru)",
    timing: "1–3 hrs dispatch",
    sameDay: true,
  },
  {
    area: "Nyarugenge (CBD, Muhima, Nyamirambo, Gitega)",
    timing: "2–4 hrs dispatch",
    sameDay: true,
  },
  {
    area: "Kicukiro (Kagarama, Niboye, Kanombe, Masaka)",
    timing: "2–4 hrs dispatch",
    sameDay: true,
  },
  {
    area: "Upcountry (Musanze, Rubavu, Huye, Rwamagana, Bugesera)",
    timing: "Next-day truck",
    sameDay: false,
  },
];

export default function HomePage() {
  const featuredProducts = getFeaturedProducts();
  const whatsappBoqHref = buildWhatsAppUrl(
    "Hello Isange Hardware, I have a contractor Bill of Quantities (BOQ) to quote for a construction project.",
  );

  return (
    <div className="bg-paper">
      {/* 1. Framed Cinematic Hero */}
      <section className="px-3 pt-3 sm:px-4 sm:pt-4">
        <div className="relative mx-auto max-w-[96rem] overflow-hidden rounded-[2rem] bg-ink text-white shadow-lift">
          {/* Background Image + Live Yard Video + Atmospheric Gradients */}
          <div className="pointer-events-none absolute inset-0">
            <Image
              src="/images/cat-tools.jpg"
              alt="Isange Hardware industrial power tools and construction equipment"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center opacity-50"
            />
            <HeroVideo />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/35" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-ink/30" />
            <div className="pointer-events-none absolute inset-0 bg-grid-light opacity-40" />
            <div className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-brand/30 blur-[120px]" />
            <div className="pointer-events-none absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-ember/15 blur-[110px]" />
          </div>

          <div className="relative mx-auto max-w-7xl px-5 pt-14 pb-16 sm:px-8 sm:pt-20 sm:pb-24 lg:px-10">
            <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12">
              {/* Left: Monumental Headline & Search */}
              <div className="space-y-6 lg:col-span-7">
                <div className="inline-flex items-center gap-2.5 rounded-full bg-white/10 px-4 py-1.5 text-xs font-medium text-white/90 ring-1 ring-white/15 backdrop-blur-md">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em]">
                    Gisozi, Kigali · Direct Hardware Importer
                  </span>
                </div>

                <h1 className="font-display text-5xl font-extrabold leading-[0.94] tracking-[-0.035em] text-white font-wide sm:text-6xl lg:text-[4.5rem]">
                  Hardware &amp; building supply{" "}
                  <span className="text-gradient-brand">built for Kigali.</span>
                </h1>

                <p className="max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
                  Structural cement, deformed rebar, Bosch &amp; Makita power tools, PPR piping and
                  architectural finishes — quoted to your BOQ with same-day site delivery across
                  Kigali.
                </p>

                <HeroSearch />

                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
                  <Link href="/catalog" className="btn btn-primary btn-lg w-full sm:w-auto">
                    Explore {PRODUCTS.length} products
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link href="/quote" className="btn btn-outline-light btn-lg w-full sm:w-auto">
                    Request BOQ quote
                  </Link>
                </div>
              </div>

              {/* Right: Glass Trade Desk Card */}
              <div className="hidden lg:col-span-5 lg:block">
                <div className="rounded-3xl glass-dark p-6 ring-1 ring-white/15 shadow-lift">
                  <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                    <div>
                      <p className="eyebrow text-brand-bright">
                        <Sparkles className="h-3.5 w-3.5" />
                        Live trade counter
                      </p>
                      <h2 className="mt-1 font-display text-xl font-bold tracking-tight text-white">
                        Gisozi Supply Yard
                      </h2>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-300 ring-1 ring-emerald-400/25">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      Dispatching
                    </span>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-3">
                    {TRUST_METRICS.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-2xl bg-white/[0.06] p-3.5 ring-1 ring-white/10"
                      >
                        <p className="font-display text-2xl font-extrabold tracking-tight text-white">
                          {metric.value}
                        </p>
                        <p className="mt-0.5 text-xs font-medium text-white/80">{metric.accent}</p>
                        <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-white/45">
                          {metric.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 rounded-2xl bg-white/[0.06] p-3.5 ring-1 ring-white/10">
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-white">Need a quick estimate?</p>
                      <p className="truncate text-xs text-white/60">
                        Concrete bags, rebar tonnage &amp; steel tubes
                      </p>
                    </div>
                    <Link
                      href="/#calculators"
                      className="btn btn-light btn-sm shrink-0"
                    >
                      Calculators
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile/Tablet Metrics Strip + Stocked Brands Marquee */}
      <section className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-3 lg:hidden">
          {TRUST_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl border border-line bg-white p-4 shadow-soft"
            >
              <p className="font-display text-2xl font-extrabold tracking-tight text-ink">
                {metric.value}
              </p>
              <p className="mt-0.5 text-xs font-semibold text-brand">{metric.accent}</p>
              <p className="mt-0.5 text-[11px] text-muted">{metric.label}</p>
            </div>
          ))}
        </div>

        {/* Stocked Brands Marquee */}
        <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-line bg-white px-5 py-4 shadow-soft sm:flex-row sm:items-center sm:gap-6">
          <span className="shrink-0 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
            Stocked brands
          </span>
          <div className="relative flex-1 overflow-hidden mask-fade-x">
            <div className="flex w-max items-center gap-3 animate-marquee">
              {[...STOCKED_BRANDS, ...STOCKED_BRANDS].map((brand, idx) => (
                <Link
                  key={`${brand}-${idx}`}
                  href={`/catalog?q=${encodeURIComponent(brand)}`}
                  className="inline-flex h-8 shrink-0 items-center rounded-full border border-line bg-paper px-3.5 font-display text-xs font-bold tracking-tight text-ink transition-colors hover:border-brand hover:bg-brand hover:text-white"
                >
                  {brand}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Shop by Department — Asymmetric Editorial Bento Grid */}
      <section id="departments" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow text-brand">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" />
              Departments · EN / FR / RW
            </p>
            <h2 className="section-title mt-2">Shop by department</h2>
            <p className="section-lead">
              Six stocked trade departments under one roof in Gisozi — with Kinyarwanda and French
              trade names for fast site ordering.
            </p>
          </div>
          <Link href="/catalog" className="btn btn-outline self-start sm:self-auto">
            View full catalog
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-12">
          {CATEGORIES.map((category, idx) => {
            const count = getProductsByCategory(category.slug).length;
            const isHeroTile = idx < 2;
            return (
              <Link
                key={category.slug}
                href={`/catalog?category=${category.slug}`}
                className={`group relative overflow-hidden rounded-3xl bg-ink shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift ${
                  isHeroTile
                    ? "col-span-2 aspect-[16/10] sm:aspect-[16/9] lg:col-span-6"
                    : "col-span-1 aspect-[4/5] sm:aspect-square lg:col-span-3"
                }`}
              >
                <Image
                  src={category.image}
                  alt={category.title}
                  fill
                  sizes={
                    isHeroTile
                      ? "(max-width: 1024px) 100vw, 50vw"
                      : "(max-width: 1024px) 50vw, 25vw"
                  }
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/10 transition-opacity duration-300 group-hover:via-ink/40" />

                {/* Top row: count pill + floating arrow */}
                <div className="absolute inset-x-3.5 top-3.5 flex items-center justify-between gap-2 sm:inset-x-5 sm:top-5">
                  <span className="inline-flex items-center gap-1.5 rounded-full glass-dark px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-white ring-1 ring-white/15 sm:text-[11px]">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-bright" />
                    {count} lines
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white ring-1 ring-white/20 backdrop-blur-md transition-all duration-300 group-hover:bg-brand group-hover:ring-brand">
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>

                {/* Bottom content */}
                <div className="absolute inset-x-3.5 bottom-3.5 sm:inset-x-5 sm:bottom-5">
                  {isHeroTile ? (
                    <div className="mb-2.5 hidden flex-wrap gap-1.5 sm:flex">
                      {category.highlights.map((item) => (
                        <span
                          key={item}
                          className="rounded-full bg-white/12 px-2.5 py-0.5 text-[11px] font-medium text-white/90 backdrop-blur-md"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  ) : null}
                  <h3
                    className={`font-display font-extrabold leading-tight tracking-tight text-white ${
                      isHeroTile ? "text-2xl sm:text-3xl font-wide" : "text-lg sm:text-xl"
                    }`}
                  >
                    {category.title}
                  </h3>
                  <p className="mt-1 line-clamp-1 text-[11px] text-white/75 sm:text-xs">
                    <span className="font-mono text-white/50">RW</span> {category.tradeNames.rw}
                  </p>
                  <p className="hidden line-clamp-1 text-xs text-white/60 sm:block">
                    <span className="font-mono text-white/45">FR</span> {category.tradeNames.fr}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. Applications — Built Around Real Site Phases */}
      <section
        id="applications"
        className="border-y border-line bg-white py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="eyebrow text-brand">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" />
              Site Applications
            </p>
            <h2 className="section-title mt-2">Built around real site phases</h2>
            <p className="section-lead">
              Jump straight to the materials needed at each stage of your build — from excavation to
              final handover.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {APPLICATIONS.map((app) => (
              <div
                key={app.num}
                className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-paper shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-ink/20 hover:shadow-lift"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-concrete">
                  <Image
                    src={app.image}
                    alt={app.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent" />
                  <span className="absolute left-3.5 top-3.5 rounded-full glass-dark px-3 py-1 font-mono text-[11px] font-semibold text-white ring-1 ring-white/15">
                    Phase {app.num}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-xl font-bold tracking-tight text-ink">
                    {app.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted">{app.tagline}</p>

                  <div className="mt-auto flex flex-wrap gap-2 pt-5">
                    {app.categories.map((slug) => {
                      const cat = getCategoryBySlug(slug);
                      if (!cat) return null;
                      return (
                        <Link
                          key={slug}
                          href={`/catalog?category=${slug}`}
                          className="inline-flex items-center gap-1 rounded-full border border-line bg-white px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white"
                        >
                          {cat.shortLabel}
                          <ArrowUpRight className="h-3 w-3" />
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured & Fast-Moving Supplies */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow text-brand">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" />
              Site Essentials
            </p>
            <h2 className="section-title mt-2">Fast-moving stock, ready to dispatch</h2>
            <p className="section-lead">
              Add quantities straight to your Quote List and submit in one click for an itemised RWF
              proforma.
            </p>
          </div>
          <Link href="/catalog" className="btn btn-outline self-start sm:self-auto">
            Browse all {PRODUCTS.length} items
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3.5 sm:gap-6 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 5. Why Isange — Dark Architectural Advantage Band */}
      <section className="px-3 sm:px-4">
        <div className="relative mx-auto max-w-[96rem] overflow-hidden rounded-[2rem] bg-ink py-16 text-white shadow-lift sm:py-24">
          <div className="pointer-events-none absolute inset-0 bg-grid-light opacity-50" />
          <div className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full bg-brand/25 blur-[120px]" />
          <div className="pointer-events-none absolute -bottom-32 left-1/4 h-[360px] w-[360px] rounded-full bg-graphite/60 blur-[120px]" />

          <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="eyebrow text-brand-bright">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-bright" />
                  Why Isange Hardware
                </p>
                <h2 className="mt-2 font-display text-4xl font-extrabold leading-[0.95] tracking-[-0.03em] text-white font-wide sm:text-5xl lg:text-6xl">
                  Built for contractors &amp; procurement teams
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-white/65 sm:text-base">
                Reliable stock depth, transparent RWF proformas, and dependable logistics from our
                Gisozi yard to sites across Rwanda.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {VALUE_PROPS.map((prop, index) => {
                const Icon = prop.icon;
                return (
                  <div
                    key={prop.title}
                    className="group relative flex flex-col rounded-3xl bg-white/[0.05] p-6 ring-1 ring-white/10 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.09] hover:ring-white/20"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand/20 text-brand-bright ring-1 ring-brand/30 transition-colors group-hover:bg-brand group-hover:text-white">
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="font-mono text-xs text-white/30">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mt-6 font-display text-xl font-bold tracking-tight text-white">
                      {prop.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/65">{prop.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Project Estimators / Calculators */}
      <section id="calculators" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="max-w-3xl">
          <p className="eyebrow text-brand">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" />
            Project Estimators
          </p>
          <h2 className="section-title mt-2">
            Estimate cement, rebar &amp; steel before you quote
          </h2>
          <p className="section-lead">
            Instant rough site quantities with one-click addition to your Quote List — our Gisozi
            desk confirms final volumes on your proforma.
          </p>
        </div>

        <MaterialCalculators />
      </section>

      {/* 7. 3-Step Procurement Process */}
      <section className="border-y border-line bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow text-brand">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                How It Works
              </p>
              <h2 className="section-title mt-2">From schedule to site delivery</h2>
            </div>
            <Link href="/quote" className="btn btn-dark self-start sm:self-auto">
              Start your request
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="relative mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-16 right-16 top-10 hidden border-t border-dashed border-line sm:block"
            />
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="relative flex flex-col rounded-3xl border border-line bg-paper p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift sm:p-7"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-ink font-mono text-sm font-bold text-white shadow-soft">
                  {item.step}
                </span>
                <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Contractor & BOQ Split Showcase */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-ink text-white shadow-lift">
          <div className="pointer-events-none absolute inset-0 bg-grid-light opacity-40" />
          <div className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-brand/35 blur-[120px]" />

          <div className="relative grid grid-cols-1 lg:grid-cols-12">
            <div className="px-6 py-12 sm:px-10 sm:py-16 lg:col-span-7 lg:px-12">
              <p className="eyebrow text-brand-bright">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-bright" />
                Contractors · Engineers · Procurement
              </p>
              <h2 className="mt-3 font-display text-4xl font-extrabold leading-[0.95] tracking-[-0.03em] text-white font-wide sm:text-5xl">
                Have a Bill of Quantities? Get an itemised RWF proforma.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/75">
                Attach your material schedule or combine catalog lines into one Quote List. Our
                Gisozi desk issues formal EBM-ready proforma invoices within 2 business hours.
              </p>

              <ul className="mt-7 grid grid-cols-1 gap-3 text-sm text-white/90 sm:grid-cols-2">
                {[
                  "Upload a BOQ, drawing, or handwritten photo",
                  "One consolidated proforma across every department",
                  "Contractor volume rates on bulk orders",
                  "Scheduled pickup & 5-ton flatbed site drops",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                      <Check className="h-3 w-3" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-9 flex flex-wrap gap-3">
                <Link href="/quote" className="btn btn-primary btn-lg">
                  Open BOQ quote form
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={whatsappBoqHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp btn-lg"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp BOQ desk
                </a>
              </div>
            </div>

            <div className="relative min-h-[300px] lg:col-span-5">
              <Image
                src="/images/yard-rhs-tubes.webp"
                alt="Stacked structural hollow steel sections at Isange Hardware yard"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent lg:bg-gradient-to-r lg:from-ink/70 lg:via-transparent lg:to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 rounded-2xl glass-dark p-4 ring-1 ring-white/15">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-brand-bright">
                  Fast Turnaround
                </p>
                <p className="mt-1 font-display text-lg font-bold text-white">
                  EBM-ready RWF proformas in under 2 business hours
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Contractor FAQ — Two-Column Editorial Accordion */}
      <section id="faq" className="border-y border-line bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
              <p className="eyebrow text-brand">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                Contractor FAQ
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold leading-[1.02] tracking-[-0.03em] text-ink font-wide sm:text-4xl lg:text-[2.65rem]">
                Procurement &amp; delivery questions
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                Straight answers on pricing, BOQ attachments, EBM VAT proformas, and upcountry
                dispatch.
              </p>

              <div className="mt-6 rounded-2xl border border-line bg-paper p-5">
                <p className="text-sm font-semibold text-ink">Need to speak with our desk?</p>
                <p className="mt-1 text-xs text-muted">
                  Direct stock checks and urgent Kigali dispatch coordination.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <a href={SITE_CONFIG.phoneHref} className="btn btn-dark btn-sm">
                    <Phone className="h-3.5 w-3.5" />
                    Call desk
                  </a>
                  <a
                    href={whatsappBoqHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-whatsapp btn-sm"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-7">
              {CONTRACTOR_FAQS.map((item) => (
                <details
                  key={item.question}
                  className="group rounded-2xl border border-line bg-paper transition-colors open:border-ink/20 open:bg-white open:shadow-soft"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-display text-lg font-bold tracking-tight text-ink sm:p-6">
                    <span>{item.question}</span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-white text-ink transition-all duration-200 group-open:rotate-45 group-open:border-brand group-open:bg-brand group-open:text-white">
                      <Plus className="h-4 w-4" />
                    </span>
                  </summary>
                  <p className="px-5 pb-5 text-sm leading-relaxed text-muted sm:px-6 sm:pb-6 sm:text-base">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10. Gisozi Depot & Delivery Coverage */}
      <section id="contact" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* Left: Store Information */}
          <div className="lg:col-span-5">
            <p className="eyebrow text-brand">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" />
              Visit &amp; Dispatch
            </p>
            <h2 className="section-title mt-2">Gisozi supply yard &amp; trade counter</h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Inspect finishes in person, load pickups directly at our Gisozi yard, or reserve stock
              ahead by phone.
            </p>

            <dl className="mt-8 space-y-4">
              <div className="flex items-start gap-4 rounded-2xl border border-line bg-white p-4 shadow-soft">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ink text-white">
                  <MapPin className="h-5 w-5 text-brand-bright" />
                </div>
                <div>
                  <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Address
                  </dt>
                  <dd className="mt-0.5 text-sm font-semibold text-ink">
                    {SITE_CONFIG.location}
                  </dd>
                  <dd className="text-xs text-muted">{SITE_CONFIG.landmark}</dd>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-line bg-white p-4 shadow-soft">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ink text-white">
                  <Clock className="h-5 w-5 text-brand-bright" />
                </div>
                <div>
                  <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Hours
                  </dt>
                  <dd className="mt-0.5 text-sm font-semibold text-ink">
                    {SITE_CONFIG.hoursWeekday}
                  </dd>
                  <dd className="text-xs text-muted">{SITE_CONFIG.hoursSunday}</dd>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-line bg-white p-4 shadow-soft">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ink text-white">
                  <Phone className="h-5 w-5 text-brand-bright" />
                </div>
                <div>
                  <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Sales Desk &amp; Email
                  </dt>
                  <dd className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                    <a
                      href={SITE_CONFIG.phoneHref}
                      className="font-mono font-bold text-ink transition-colors hover:text-brand"
                    >
                      {SITE_CONFIG.phoneDisplay}
                    </a>
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-ink"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      {SITE_CONFIG.email}
                    </a>
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          {/* Right: Kigali Delivery Schedule Card */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-lift">
              <div className="relative overflow-hidden bg-ink px-6 py-6 text-white sm:px-8">
                <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-brand/35 blur-3xl" />
                <div className="relative flex items-center justify-between gap-4">
                  <div>
                    <p className="eyebrow text-brand-bright">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-bright" />
                      Site Logistics
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                      Kigali &amp; upcountry delivery windows
                    </h3>
                  </div>
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-white ring-1 ring-white/15">
                    <Truck className="h-5 w-5" />
                  </div>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <ul className="divide-y divide-line">
                  {KIGALI_ZONES.map((zone) => (
                    <li
                      key={zone.area}
                      className="flex flex-col justify-between gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center"
                    >
                      <span className="text-sm font-medium text-ink">{zone.area}</span>
                      <span
                        className={`inline-flex shrink-0 self-start items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs font-semibold sm:self-auto ${
                          zone.sameDay
                            ? "bg-emerald-500/10 text-emerald-800 ring-1 ring-emerald-500/20"
                            : "bg-ink text-white"
                        }`}
                      >
                        {zone.sameDay ? (
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        ) : null}
                        {zone.timing}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl bg-paper p-4 sm:flex-row sm:items-center">
                  <span className="text-xs font-medium text-muted">
                    Pickup &amp; 5-ton flatbed dispatch available from Gisozi yard.
                  </span>
                  <Link href="/quote" className="btn btn-primary btn-sm shrink-0">
                    Book delivery
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
