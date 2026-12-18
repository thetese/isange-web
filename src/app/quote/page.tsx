import React from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { QuoteFormClient } from "@/components/QuoteFormClient";
import { SITE_CONFIG } from "@/lib/site-config";

const QUOTE_TITLE = "Official Contractor Quote & BOQ Proforma Request";
const QUOTE_DESCRIPTION =
  "Build your hardware material schedule, paste or upload a Bill of Quantities (BOQ), and generate an official EBM-ready proforma quote request from Isange Hardware in Gisozi, Kigali.";

export const metadata: Metadata = {
  title: QUOTE_TITLE,
  description: QUOTE_DESCRIPTION,
  alternates: {
    canonical: "/quote",
  },
  openGraph: {
    type: "website",
    url: "/quote",
    title: `${QUOTE_TITLE} | Isange Hardware — Kigali, Rwanda`,
    description: QUOTE_DESCRIPTION,
    images: [
      {
        url: SITE_CONFIG.ogImage,
        alt: "Isange Hardware Contractor BOQ Proforma Request",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${QUOTE_TITLE} | Isange Hardware — Kigali, Rwanda`,
    description: QUOTE_DESCRIPTION,
    images: [SITE_CONFIG.ogImage],
  },
};

export default function QuotePage() {
  return (
    <div className="bg-paper">
      <div className="print:hidden">
        <PageHeader
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Official Quote & BOQ" }]}
          title="Contractor Quote & BOQ Builder"
          description="Build your material schedule, import unlisted BOQ lines or drawings, and generate an official printable proforma request from our Gisozi procurement desk."
        />
      </div>

      <QuoteFormClient />
    </div>
  );
}
