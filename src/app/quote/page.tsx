import React from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { QuoteFormClient } from "@/components/QuoteFormClient";

export const metadata: Metadata = {
  title: "Request Contractor & BOQ Quote",
  description:
    "Submit your construction Bill of Quantities (BOQ) or Quote List to Isange Hardware in Gisozi, Kigali for fast RWF proforma pricing and bulk delivery.",
};

export default function QuotePage() {
  return (
    <div className="bg-paper">
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Bulk Quote & BOQ" }]}
        title="Contractor Bulk Quote & BOQ Request"
        description="Review your selected hardware supplies, add unlisted BOQ materials, and generate an official proforma reference from our Gisozi depot."
      />

      <QuoteFormClient />
    </div>
  );
}
