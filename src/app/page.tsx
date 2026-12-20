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
  PRODUCTS,
} from "@/data/products";
import { BrandMarquee } from "@/components/BrandMarquee";
import { HeroVideo } from "@/components/HeroVideo";
import { MaterialCalculators } from "@/components/MaterialCalculators";
import { ProductCard } from "@/components/ProductCard";
import { SmartImage } from "@/components/SmartImage";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/lib/site-config";

const TRUST_METRICS = [
  { value: "Direct Importer", label: "Gisozi trade yard & showroom" },
  { value: "Same-Day Kigali", label: "Gasabo, Nyarugenge & Kicukiro" },
  { value: "< 2 Hours", label: "Itemised RWF & EBM proforma" },
  { value: "Yard or Site", label: "Counter loading & 5-ton drops" },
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
    tagline: "Cement, rebar, formwork and waterproofing.",
    image: "/images/prod-cement-42.jpg",
    categories: ["building-materials"],
  },
  {
    num: "02",
    title: "Roofing & steelwork",
    tagline: "Hollow sections, roofing sheets and anchors.",
    image: "/images/yard-u-channels.webp",
    categories: ["steel-fasteners"],
  },
  {
    num: "03",
    title: "Plumbing & electrical fit-out",
    tagline: "PN20 PPR pipes, valves, cables and boards.",
    image: "/images/cat-electrical.jpg",
    categories: ["plumbing-sanitary", "electrical-lighting"],
  },
  {
    num: "04",
    title: "Finishing & handover",
    tagline: "Emulsions, primers, plasterboard and tools.",
    image: "/images/cat-paint.jpg",
    categories: ["paints-finishes", "power-hand-tools"],
  },
];

const VALUE_PROPS = [
  {
    num: "01",
    icon: Layers,
    title: "Single-proforma consolidation",
    description:
      "Combine cement, steel, plumbing, electrical, tools and finishes onto one itemised order from Gisozi.",
  },
  {
    num: "02",
    icon: FileText,
    title: "BOQ & drawing take-offs",
    description:
      "Send a spreadsheet, PDF drawing, or photo of a handwritten list — our counter prices every line.",
  },
  {
    num: "03",
    icon: Truck,
    title: "Direct yard pickup or delivery",
    description:
      "Load your own truck at KG 667 St, Gisozi or schedule same-day Kigali and next-day upcountry flatbeds.",
  },
  {
    num: "04",
    icon: ShieldCheck,
    title: "Official EBM VAT invoices",
    description:
      "Compliant RWF proformas and EBM receipts issued within 2 business hours for contractors and NGOs.",
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Send your schedule",
    description:
      "Add catalog items to your Quote List, attach a BOQ or drawing, or WhatsApp a photo of your site list.",
  },
  {
    step: "02",
    title: "Receive itemised pricing",
    description:
      "Our Gisozi desk returns current RWF pricing — including bulk contractor rates — within 2 business hours.",
  },
  {
    step: "03",
    title: "Collect or dispatch to site",
    description:
      "Approve your proforma and load at our yard or book same-day Kigali and next-day upcountry delivery.",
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
  const featuredProducts = getFeaturedProducts().slice(0, 8);
  const whatsappBoqHref = buildWhatsAppUrl(
    "Hello Isange Hardware, I have a contractor Bill of Quantities (BOQ) to quote for a construction project.",
  );

  const homeJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_CONFIG.url}/#website`,
        url: SITE_CONFIG.url,
        name: SITE_CONFIG.legalName,
        publisher: { "@id": `${SITE_CONFIG.url}/#store` },
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${SITE_CONFIG.url}/catalog?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_CONFIG.url}/#faq`,
        mainEntity: CONTRACTOR_FAQS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homeJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      {/* 1. Full-Bleed Architectural Hero — All 3 Yard Videos */}
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="pointer-events-none absolute inset-0">
          <Image
            src="/images/shop-cement-delivery-truck.webp"
            alt="Isange Hardware cement delivery truck at Gisozi yard in Kigali"
            fill
            priority
            fetchPriority="high"
            sizes="100vw"
            className="object-cover object-center opacity-85"
          />
        </div>
        <HeroVideo />

        <div className="relative z-10 mx-auto max-w-7xl px-4 pt-16 pb-24 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <div className="max-w-xl">
            <p className="eyebrow text-white/80">
              <span className="h-[2px] w-6 bg-brand" />
              Gisozi, Kigali · Trade &amp; Contractor Supply
            </p>

            <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.03] tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.5rem]">
              Hardware &amp; building supply for Kigali.
            </h1>

            <p className="mt-4 max-w-md text-base leading-relaxed text-white/85 sm:text-lg">
              Cement, steel rebar, power tools, plumbing and finishes — same-day dispatch from our
              Gisozi yard.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link href="/catalog" className="btn btn-primary btn-lg w-full sm:w-auto">
                Browse Catalog
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/quote" className="btn btn-outline-light btn-lg w-full sm:w-auto">
                Request a Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Branded Stock Auto-Sliding Logo Strip — Directly Under Hero */}
      <section className="border-b border-line bg-paper py-5 sm:py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BrandMarquee brands={STOCKED_BRANDS} />
        </div>
      </section>

      {/* Grounded Trade Ledger Bar */}
      <div className="border-b border-line bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-line lg:grid-cols-4 lg:divide-y-0">
          {TRUST_METRICS.map((metric) => (
            <div key={metric.label} className="px-4 py-5 sm:px-6">
              <p className="font-display text-xl font-bold text-ink sm:text-2xl">{metric.value}</p>
              <p className="mt-0.5 text-xs text-muted">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Departments — Clean Unobstructed Photos + Trilingual Captions */}
      <section id="departments" className="border-b border-line bg-paper py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow text-brand">
                <span className="h-[2px] w-5 bg-brand" />
                Departments · EN / FR / RW
              </p>
              <h2 className="section-title mt-2">Shop by department</h2>
              <p className="section-lead">
                Six core hardware departments stocked in Gisozi with Kinyarwanda and French trade
                names.
              </p>
            </div>
            <Link href="/catalog" className="btn btn-outline self-start sm:self-auto">
              View full catalog
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((category, idx) => (
              <Link
                key={category.slug}
                href={`/catalog?category=${category.slug}`}
                className="group flex flex-col overflow-hidden rounded-lg border border-line bg-white transition-all duration-150 hover:border-ink/50 hover:shadow-card-hover"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-line bg-concrete">
                  <SmartImage
                    src={category.image}
                    alt={category.title}
                    fill
                    eager
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <span className="font-mono text-[11px] text-muted">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div className="mt-1.5 flex items-center justify-between gap-3">
                    <h3 className="font-display text-xl font-bold text-ink group-hover:text-brand">
                      {category.title}
                    </h3>
                    <ArrowRight className="h-4 w-4 shrink-0 text-muted transition-transform group-hover:translate-x-1 group-hover:text-brand" />
                  </div>
                  <p className="mt-2 line-clamp-1 text-xs text-muted">
                    <span className="font-mono font-semibold text-ink/70">RW:</span>{" "}
                    {category.tradeNames.rw}
                  </p>
                  <p className="mt-0.5 line-clamp-1 text-xs text-muted">
                    <span className="font-mono font-semibold text-ink/70">FR:</span>{" "}
                    {category.tradeNames.fr}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Fast-Moving Stock */}
      <section className="border-b border-line bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow text-brand">
                <span className="h-[2px] w-5 bg-brand" />
                Site Essentials
              </p>
              <h2 className="section-title mt-2">Fast-moving stock, ready to dispatch</h2>
              <p className="section-lead">
                Add items straight to your Quote List to receive one itemised RWF proforma.
              </p>
            </div>
            <Link href="/catalog" className="btn btn-outline self-start sm:self-auto">
              Browse full catalog
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
            {featuredProducts.map((product, idx) => (
              <ProductCard key={product.id} product={product} eager={idx < 4} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Site Applications */}
      <section id="applications" className="border-b border-line bg-paper py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="eyebrow text-brand">
              <span className="h-[2px] w-5 bg-brand" />
              Applications
            </p>
            <h2 className="section-title mt-2">Supplied by build phase</h2>
            <p className="section-lead">
              Jump directly to the departments required at each stage of your project.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {APPLICATIONS.map((app) => (
              <div
                key={app.num}
                className="flex flex-col overflow-hidden rounded-lg border border-line bg-white"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-line bg-concrete">
                  <SmartImage
                    src={app.image}
                    alt={app.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <span className="font-mono text-xs font-bold text-brand">PHASE {app.num}</span>
                  <h3 className="mt-1 font-display text-lg font-bold text-ink">{app.title}</h3>
                  <p className="mt-1 text-sm text-muted">{app.tagline}</p>

                  <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                    {app.categories.map((slug) => {
                      const cat = getCategoryBySlug(slug);
                      if (!cat) return null;
                      return (
                        <Link
                          key={slug}
                          href={`/catalog?category=${slug}`}
                          className="rounded border border-line bg-paper px-2.5 py-1 text-xs font-semibold text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white"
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

      {/* 5. Why Isange — Disciplined Architectural Columns */}
      <section className="border-b border-line bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="eyebrow text-brand">
              <span className="h-[2px] w-5 bg-brand" />
              Why Contractors Order Here
            </p>
            <h2 className="section-title mt-2">Built for site procurement</h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {VALUE_PROPS.map((prop) => {
              const Icon = prop.icon;
              return (
                <div key={prop.title} className="border-t-2 border-ink pt-5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-brand">{prop.num}</span>
                    <Icon className="h-5 w-5 text-ink/70" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-ink">{prop.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{prop.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Material Calculators */}
      <section id="calculators" className="border-b border-line bg-paper py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="eyebrow text-brand">
              <span className="h-[2px] w-5 bg-brand" />
              Project Estimators
            </p>
            <h2 className="section-title mt-2">
              Estimate cement, rebar &amp; steel before you quote
            </h2>
            <p className="section-lead">
              Rough site take-offs you can add straight to your Quote List — our counter verifies
              final quantities on your proforma.
            </p>
          </div>

          <MaterialCalculators />
        </div>
      </section>

      {/* 7. 3-Step Procurement Process */}
      <section className="border-b border-line bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow text-brand">
                <span className="h-[2px] w-5 bg-brand" />
                How It Works
              </p>
              <h2 className="section-title mt-2">From material list to site delivery</h2>
            </div>
            <Link href="/quote" className="btn btn-outline self-start sm:self-auto">
              Start your request
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 divide-y divide-line rounded-lg border border-line bg-paper sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {PROCESS_STEPS.map((item) => (
              <div key={item.step} className="p-6 sm:p-7">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded bg-ink font-mono text-xs font-bold text-white">
                  {item.step}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Contractor BOQ Full-Bleed Split */}
      <section className="bg-ink text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-12">
          <div className="px-4 py-14 sm:px-6 sm:py-16 lg:col-span-7 lg:px-8 lg:py-20">
            <p className="eyebrow text-white/65">
              <span className="h-[2px] w-5 bg-brand" />
              Contractors · Engineers · Procurement
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-[1.05] text-white sm:text-4xl lg:text-5xl">
              Have a Bill of Quantities? Get an itemised RWF proforma.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/75">
              Attach your BOQ spreadsheet, drawing, or photo of a handwritten list. Our Gisozi desk
              issues formal EBM-ready proformas within 2 business hours.
            </p>

            <ul className="mt-6 space-y-2.5 text-sm text-white/90">
              {[
                "Upload a BOQ, architectural drawing, or photo of a site list",
                "One consolidated proforma across all six departments",
                "Contractor volume rates on bulk quantities",
                "Scheduled pickup and 5-ton flatbed site drops",
              ].map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-bright" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/quote" className="btn btn-primary btn-lg">
                Open BOQ Quote Form
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={whatsappBoqHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-lg"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp BOQ Desk
              </a>
            </div>
          </div>

          <div className="relative min-h-[280px] bg-steel lg:col-span-5">
            <SmartImage
              src="/images/yard-rhs-tubes.webp"
              alt="Stacked structural hollow steel sections at Isange Hardware yard in Gisozi"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* 9. Contractor FAQ */}
      <section id="faq" className="border-b border-line bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="eyebrow text-brand">
                <span className="h-[2px] w-5 bg-brand" />
                Contractor FAQ
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold leading-[1.08] text-ink sm:text-4xl">
                Procurement &amp; delivery questions
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Direct answers on pricing, BOQ attachments, EBM VAT invoices, and dispatch windows.
              </p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                <a href={SITE_CONFIG.phoneHref} className="btn btn-dark btn-sm">
                  <Phone className="h-3.5 w-3.5" />
                  Call Desk
                </a>
                <a
                  href={whatsappBoqHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-sm"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-emerald-700" />
                  WhatsApp
                </a>
              </div>
            </div>

            <div className="divide-y divide-line border-y border-line lg:col-span-8">
              {CONTRACTOR_FAQS.map((item) => (
                <details key={item.question} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-bold text-ink sm:text-lg">
                    <span>{item.question}</span>
                    <Plus className="h-4 w-4 shrink-0 text-muted transition-transform duration-150 group-open:rotate-45 group-open:text-brand" />
                  </summary>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10. Gisozi Depot & Kigali Delivery Windows */}
      <section id="contact" className="bg-paper py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            {/* Store Details */}
            <div className="lg:col-span-5">
              <p className="eyebrow text-brand">
                <span className="h-[2px] w-5 bg-brand" />
                Visit &amp; Dispatch
              </p>
              <h2 className="section-title mt-2">Gisozi supply yard &amp; trade counter</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                Inspect finishes in person, load pickups directly at our Gisozi yard, or reserve
                stock ahead by phone.
              </p>

              <dl className="mt-7 divide-y divide-line border-y border-line">
                <div className="flex items-start gap-3.5 py-4">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                      Address
                    </dt>
                    <dd className="mt-0.5 text-sm font-semibold text-ink">
                      {SITE_CONFIG.location}
                    </dd>
                    <dd className="text-xs text-muted">{SITE_CONFIG.landmark}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 py-4">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                      Hours
                    </dt>
                    <dd className="mt-0.5 text-sm font-semibold text-ink">
                      {SITE_CONFIG.hoursWeekday}
                    </dd>
                    <dd className="text-xs text-muted">{SITE_CONFIG.hoursSunday}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 py-4">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                      Sales Desk &amp; Email
                    </dt>
                    <dd className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                      <a
                        href={SITE_CONFIG.phoneHref}
                        className="font-mono font-bold text-ink underline decoration-brand decoration-2 underline-offset-4"
                      >
                        {SITE_CONFIG.phoneDisplay}
                      </a>
                      <a
                        href={SITE_CONFIG.secondaryPhoneHref}
                        className="font-mono text-muted hover:text-ink"
                      >
                        {SITE_CONFIG.secondaryPhoneDisplay}
                      </a>
                      <a
                        href={`mailto:${SITE_CONFIG.email}`}
                        className="inline-flex items-center gap-1.5 text-muted hover:text-ink"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        {SITE_CONFIG.email}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            {/* Kigali Delivery Schedule Table */}
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-lg border border-line bg-white shadow-subtle">
                <div className="flex items-center justify-between border-b border-line bg-ink px-6 py-5 text-white">
                  <div>
                    <p className="eyebrow text-white/60">Site Logistics</p>
                    <h3 className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
                      Kigali &amp; upcountry delivery windows
                    </h3>
                  </div>
                  <Truck className="h-5 w-5 shrink-0 text-white/70" />
                </div>

                <ul className="divide-y divide-line px-6">
                  {KIGALI_ZONES.map((zone) => (
                    <li
                      key={zone.area}
                      className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center"
                    >
                      <span className="text-sm font-medium text-ink">{zone.area}</span>
                      <span className="shrink-0 self-start rounded bg-paper px-2.5 py-1 font-mono text-xs font-semibold text-ink ring-1 ring-line sm:self-auto">
                        {zone.timing}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-col items-start justify-between gap-3 border-t border-line bg-paper px-6 py-4 sm:flex-row sm:items-center">
                  <span className="text-xs text-muted">
                    Pickup &amp; 5-ton flatbed dispatch available from Gisozi yard.
                  </span>
                  <Link href="/quote" className="btn btn-primary btn-sm shrink-0">
                    Book Delivery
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
