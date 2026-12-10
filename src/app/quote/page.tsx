import React from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { QuoteFormClient } from "@/components/QuoteFormClient";

export const metadata: Metadata = {
  title: "Official Contractor Quote & BOQ Proforma Request",
  description:
    "Build your hardware material schedule, paste or upload a Bill of Quantities (BOQ), and generate an official EBM-ready proforma quote request from Isange Hardware in Gisozi, Kigali.",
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
