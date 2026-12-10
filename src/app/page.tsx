import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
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
  { label: "Stocked hardware SKUs", value: `${PRODUCTS.length} Core Lines` },
  { label: "Gisozi depot dispatch", value: "Same-Day Kigali" },
  { label: "Itemised quotes in < 2 hrs", value: "BOQ → Proforma" },
  { label: "Collection or nationwide delivery", value: "Yard or Site" },
];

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
    title: "Complete Project Consolidation",
    description: "Every department on one itemised proforma.",
  },
  {
    icon: FileText,
    title: "Quotes Matched to Your Spec",
    description: "Send a BOQ, drawing, or handwritten list — we price every line.",
  },
  {
    icon: Truck,
    title: "Yard Collection or Nationwide Delivery",
    description: "Load at Gisozi or schedule flatbed drops across Rwanda.",
  },
  {
    icon: ShieldCheck,
    title: "EBM VAT Proformas",
    description: "Official quotes and invoices within 2 business hours.",
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Send your schedule",
    description:
      "Add catalog items, attach a BOQ or drawing, or WhatsApp a photo of your list.",
  },
  {
    step: "02",
    title: "Receive itemised pricing",
    description: "Our Gisozi desk returns an itemised RWF proforma within 2 business hours.",
  },
  {
    step: "03",
    title: "Coordinate site delivery",
    description:
      "Collect at the yard or schedule same-day Kigali and next-day upcountry drops.",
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
  { area: "Gasabo (Gisozi, Kimironko, Nyarutarama, Kacyiru)", timing: "1–3 hrs dispatch" },
  { area: "Nyarugenge (CBD, Muhima, Nyamirambo, Gitega)", timing: "2–4 hrs dispatch" },
  { area: "Kicukiro (Kagarama, Niboye, Kanombe, Masaka)", timing: "2–4 hrs dispatch" },
  { area: "Upcountry (Musanze, Rubavu, Huye, Rwamagana, Bugesera)", timing: "Next-day truck" },
];

export default function HomePage() {
  const featuredProducts = getFeaturedProducts();
  const whatsappBoqHref = buildWhatsAppUrl(
    "Hello Isange Hardware, I have a contractor Bill of Quantities (BOQ) to quote for a construction project.",
  );

  return (
    <div>
      {/* 1. High-Contrast Industrial Hero */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="pointer-events-none absolute inset-0">
          <Image
            src="/images/cat-tools.jpg"
            alt="Isange Hardware industrial power tools and construction equipment"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-60"
          />
          <HeroVideo />
          <div className="pointer-events-none absolute inset-0 bg-ink/70 lg:bg-transparent lg:bg-gradient-to-r lg:from-ink lg:via-ink/75 lg:to-ink/10" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 pt-12 pb-14 sm:px-6 sm:pt-20 sm:pb-20 lg:px-8">
          <div className="max-w-2xl space-y-6">
            <p className="eyebrow text-white/75">
              <span className="h-2.5 w-2.5 bg-brand" />
              Gisozi, Kigali • Direct Hardware Importer
            </p>

            <h1 className="font-display text-5xl font-extrabold leading-[0.9] text-white sm:text-6xl lg:text-7xl">
              Hardware &amp; building supply <span className="text-brand-bright">for Kigali.</span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
              Structural cement, deformed rebar, Bosch power tools, PPR piping, and finishes—quoted
              to your specification with same-day site delivery across Kigali.
            </p>

            <HeroSearch />

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
              <Link href="/catalog" className="btn btn-primary w-full sm:w-auto">
                Explore Products
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/#calculators" className="btn btn-outline-light w-full sm:w-auto">
                Material Calculators
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Stripe & Red Metrics Bar */}
      <div className="h-2 brand-stripes" />
      <div className="bg-brand text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-white/20 lg:grid-cols-4 lg:divide-y-0">
          {TRUST_METRICS.map((metric) => (
            <div key={metric.label} className="px-4 py-5 sm:px-6">
              <p className="font-display text-2xl font-extrabold uppercase leading-none sm:text-3xl">
                {metric.value}
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-white/80">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Shop by Department (EN / FR / RW) */}
      <section id="departments" className="border-b-2 border-line bg-concrete">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow text-muted">
                <span className="h-2.5 w-2.5 bg-brand" />
                Departments
              </p>
              <h2 className="mt-1 font-display text-4xl font-extrabold leading-[0.95] text-ink sm:text-5xl">
                Shop by department
              </h2>
            </div>
            <Link href="/catalog" className="btn btn-outline btn-sm self-start sm:self-auto">
              View full catalog
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            {CATEGORIES.map((category) => {
              const count = getProductsByCategory(category.slug).length;
              return (
                <Link
                  key={category.slug}
                  href={`/catalog?category=${category.slug}`}
                  className="group relative aspect-square overflow-hidden border-2 border-ink bg-ink sm:aspect-[4/3]"
                >
                  <Image
                    src={category.image}
                    alt={category.title}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-transparent" />
                  <span className="absolute left-0 top-0 bg-brand px-2 py-1 font-mono text-[10px] font-bold uppercase text-white sm:text-xs">
                    {count} lines
                  </span>
                  <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2 sm:inset-x-5 sm:bottom-4">
                    <div className="min-w-0">
                      <h3 className="font-display text-lg font-extrabold uppercase leading-tight text-white sm:text-2xl">
                        {category.title}
                      </h3>
                      <p className="mt-0.5 text-[10px] text-white/75 line-clamp-1 sm:text-xs">
                        RW: {category.tradeNames.rw}
                      </p>
                      <p className="hidden text-xs text-white/65 line-clamp-1 sm:block">
                        FR: {category.tradeNames.fr}
                      </p>
                    </div>
                    <span className="hidden h-9 w-9 shrink-0 items-center justify-center bg-white/15 text-white transition-colors group-hover:bg-brand group-hover:text-white sm:flex">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Applications — Built around real site needs */}
      <section id="applications" className="border-b-2 border-line bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div>
            <p className="eyebrow text-muted">
              <span className="h-2.5 w-2.5 bg-brand" />
              Applications
            </p>
            <h2 className="mt-1 font-display text-4xl font-extrabold leading-[0.95] text-ink sm:text-5xl">
              Built around real site needs
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {APPLICATIONS.map((app) => (
              <div key={app.num} className="card flex flex-col overflow-hidden">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-concrete">
                  <Image
                    src={app.image}
                    alt={app.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <span className="font-mono text-xs font-bold text-muted">{app.num} —</span>
                  <h3 className="mt-1 font-display text-xl font-extrabold text-ink">
                    {app.title}
                  </h3>
                  <p className="mt-0.5 text-sm italic text-muted">{app.tagline}</p>

                  <div className="mt-auto flex flex-wrap gap-2 pt-4">
                    {app.categories.map((slug) => {
                      const cat = getCategoryBySlug(slug);
                      if (!cat) return null;
                      return (
                        <Link
                          key={slug}
                          href={`/catalog?category=${slug}`}
                          className="border-2 border-line px-2 py-1 font-display text-xs font-bold uppercase text-ink hover:border-ink transition-colors"
                        >
                          {cat.shortLabel}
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
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow text-muted">
                <span className="h-2.5 w-2.5 bg-brand" />
                Site Essentials
              </p>
              <h2 className="mt-1 font-display text-4xl font-extrabold leading-[0.95] text-ink sm:text-5xl">
                Fast-moving stock, ready to dispatch
              </h2>
            </div>
            <Link href="/catalog" className="btn btn-outline btn-sm self-start sm:self-auto">
              Browse all {PRODUCTS.length} items
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. The Isange Advantage */}
      <section className="border-t-2 border-line bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div>
            <p className="eyebrow text-muted">
              <span className="h-2.5 w-2.5 bg-brand" />
              Why Isange
            </p>
            <h2 className="mt-1 font-display text-4xl font-extrabold leading-[0.95] text-ink sm:text-5xl">
              Built for contractors
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {VALUE_PROPS.map((prop) => {
              const Icon = prop.icon;
              return (
                <div key={prop.title} className="card p-5">
                  <div className="flex h-12 w-12 items-center justify-center bg-ink text-white border-b-4 border-brand">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-extrabold text-ink">
                    {prop.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted">{prop.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Project Estimators / Calculators */}
      <section id="calculators" className="border-t-2 border-line bg-concrete">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div>
            <p className="eyebrow text-muted">
              <span className="h-2.5 w-2.5 bg-brand" />
              Project estimators
            </p>
            <h2 className="mt-1 font-display text-4xl font-extrabold leading-[0.95] text-ink sm:text-5xl">
              Estimate cement, rebar &amp; steel before you quote
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-muted">
              Rough site estimates — our desk confirms exact quantities on your proforma.
            </p>
          </div>

          <MaterialCalculators />
        </div>
      </section>

      {/* 7. 3-Step Procurement Process */}
      <section className="border-t-2 border-line bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow text-muted">
                <span className="h-2.5 w-2.5 bg-brand" />
                How it works
              </p>
              <h2 className="mt-1 font-display text-4xl font-extrabold leading-[0.95] text-ink sm:text-5xl">
                From schedule to site delivery
              </h2>
            </div>
            <Link href="/quote" className="btn btn-outline btn-sm self-start sm:self-auto">
              Start your request
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {PROCESS_STEPS.map((item) => (
              <div key={item.step} className="card p-5">
                <span className="inline-flex h-11 w-11 items-center justify-center bg-brand font-display text-xl font-extrabold text-white">
                  {item.step}
                </span>
                <h3 className="mt-4 font-display text-xl font-extrabold text-ink">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm text-muted">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Contractor & BOQ Split Callout */}
      <section className="border-y-2 border-ink bg-brand text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-12">
          <div className="px-4 py-14 sm:px-6 lg:col-span-7 lg:px-8 lg:py-16">
            <p className="eyebrow text-white/85">
              <span className="h-2.5 w-2.5 bg-white" />
              Contractors • Engineers • Procurement
            </p>
            <h2 className="mt-2 font-display text-4xl font-extrabold leading-[0.95] text-white sm:text-5xl">
              Have a Bill of Quantities (BOQ)? Get an itemised RWF proforma.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/90">
              Attach your material schedule or add catalog items to your Quote List. Our Gisozi
              procurement desk issues formal EBM-ready proforma invoices within 2 business hours.
            </p>

            <ul className="mt-6 space-y-3 text-sm font-medium text-white">
              <li className="flex items-center gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center bg-ink text-white">
                  <Check className="h-3.5 w-3.5" />
                </span>
                Upload a BOQ, drawing, or photo of a handwritten list
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center bg-ink text-white">
                  <Check className="h-3.5 w-3.5" />
                </span>
                One consolidated proforma across every department
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center bg-ink text-white">
                  <Check className="h-3.5 w-3.5" />
                </span>
                Contractor rates on bulk quantities
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center bg-ink text-white">
                  <Check className="h-3.5 w-3.5" />
                </span>
                Scheduled 5-ton flatbed and pickup truck site drops
              </li>
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/quote" className="btn btn-dark">
                Open BOQ Quote Form
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={whatsappBoqHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp border-2 border-ink"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp BOQ Desk
              </a>
            </div>
          </div>

          <div className="relative min-h-[260px] border-t-4 border-ink lg:col-span-5 lg:border-t-0 lg:border-l-4">
            <Image
              src="/images/yard-rhs-tubes.webp"
              alt="Stacked structural hollow steel sections at Isange Hardware yard"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* 9. Contractor FAQ */}
      <section id="faq" className="border-b-2 border-line bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="max-w-3xl">
            <p className="eyebrow text-muted">
              <span className="h-2.5 w-2.5 bg-brand" />
              Contractor FAQ
            </p>
            <h2 className="mt-1 font-display text-4xl font-extrabold leading-[0.95] text-ink sm:text-5xl">
              Procurement &amp; delivery questions
            </h2>

            <div className="mt-8 space-y-3">
              {CONTRACTOR_FAQS.map((item) => (
                <details key={item.question} className="group card">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-display text-lg font-bold uppercase text-ink">
                    <span>{item.question}</span>
                    <Plus className="h-5 w-5 shrink-0 text-ink transition-transform duration-150 group-open:rotate-45" />
                  </summary>
                  <p className="px-5 pb-5 text-sm leading-relaxed text-muted">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10. Gisozi Depot & Delivery Coverage */}
      <section id="contact" className="bg-concrete">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left: Store Information */}
            <div className="lg:col-span-6">
              <p className="eyebrow text-muted">
                <span className="h-2.5 w-2.5 bg-brand" />
                Visit &amp; Dispatch
              </p>
              <h2 className="mt-1 font-display text-4xl font-extrabold leading-[0.95] text-ink sm:text-5xl">
                Gisozi Supply Yard &amp; Trade Counter
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted">
                Inspect finishes in person, load pickups directly at our Gisozi yard, or reserve
                stock ahead by phone.
              </p>

              <dl className="mt-8 divide-y-2 divide-line border-y-2 border-line">
                <div className="flex items-start gap-4 py-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-ink text-white border-b-4 border-brand">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted">
                      Address
                    </dt>
                    <dd className="mt-0.5 text-sm font-semibold text-ink">
                      {SITE_CONFIG.location} — {SITE_CONFIG.landmark}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-ink text-white border-b-4 border-brand">
                    <Clock className="h-5 w-5" />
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

                <div className="flex items-start gap-4 py-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-ink text-white border-b-4 border-brand">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted">
                      Sales Desk &amp; Email
                    </dt>
                    <dd className="mt-0.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                      <a
                        href={SITE_CONFIG.phoneHref}
                        className="font-mono font-bold text-ink underline decoration-brand decoration-2 underline-offset-4"
                      >
                        {SITE_CONFIG.phoneDisplay}
                      </a>
                      <a
                        href={`mailto:${SITE_CONFIG.email}`}
                        className="inline-flex items-center gap-1.5 text-muted hover:text-ink transition-colors"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        {SITE_CONFIG.email}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            {/* Right: Kigali Delivery Schedule Table */}
            <div className="lg:col-span-6">
              <div className="card border-ink p-6 shadow-hard sm:p-8">
                <div className="flex items-center justify-between border-b-2 border-line pb-4">
                  <div>
                    <p className="eyebrow text-muted">
                      <span className="h-2 w-2 bg-brand" />
                      Site Logistics
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-extrabold text-ink">
                      Kigali &amp; Upcountry Delivery Windows
                    </h3>
                  </div>
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-brand text-white">
                    <Truck className="h-5 w-5" />
                  </div>
                </div>

                <ul className="divide-y-2 divide-line">
                  {KIGALI_ZONES.map((zone) => (
                    <li
                      key={zone.area}
                      className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center"
                    >
                      <span className="text-sm font-medium text-ink">{zone.area}</span>
                      <span className="shrink-0 self-start border-l-4 border-brand bg-ink px-2.5 py-1 font-mono text-xs font-bold uppercase text-white sm:self-auto">
                        {zone.timing}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex items-center justify-between border-t-2 border-line pt-4 text-xs">
                  <span className="text-muted">Pickup &amp; 5-ton flatbed dispatch available.</span>
                  <Link
                    href="/quote"
                    className="font-display text-sm font-bold uppercase text-ink underline decoration-brand decoration-2 underline-offset-4"
                  >
                    Book Delivery →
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
