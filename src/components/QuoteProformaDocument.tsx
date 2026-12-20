"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Check,
  CheckCircle2,
  ClipboardCopy,
  Download,
  Mail,
  MessageCircle,
  Plus,
  Printer,
  Share2,
} from "lucide-react";
import type { Quote } from "@/lib/quote";
import { PRODUCT_BY_ID } from "@/data/products";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/lib/site-config";

interface QuoteProformaDocumentProps {
  confirmation: Quote;
  attachments: File[];
  onStartNew: () => void;
}

function escapeCsvCell(value: string | number): string {
  const str = String(value);
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function downloadBoqCsv(
  filename: string,
  catalogRows: Array<{ sku: string; name: string; unit: string; quantity: number; bulkEligible: boolean }>,
  customRows: Array<{ description: string; quantity: string }>,
) {
  const header = ["Line", "Type", "SKU", "Description", "Unit", "Quantity", "Rate Tier"];
  const rows: Array<Array<string | number>> = [
    header,
    ...catalogRows.map((item, idx) => [
      idx + 1,
      "Catalog",
      item.sku,
      item.name,
      item.unit,
      item.quantity,
      item.bulkEligible ? "Bulk Contractor Tier" : "Standard",
    ]),
    ...customRows.map((item, idx) => [
      catalogRows.length + idx + 1,
      "Custom BOQ",
      "CUSTOM",
      item.description,
      "—",
      item.quantity,
      "To Quote",
    ]),
  ];
  const csv = rows.map((r) => r.map(escapeCsvCell).join(",")).join("\r\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function QuoteProformaDocument({
  confirmation,
  attachments,
  onStartNew,
}: QuoteProformaDocumentProps) {
  const [copiedRef, setCopiedRef] = useState(false);
  const [shareFallback, setShareFallback] = useState(false);

  const submittedDate = new Date(confirmation.submittedAt);
  const validUntilDate = new Date(submittedDate.getTime() + 7 * 86_400_000);
  const formatDate = (date: Date) =>
    date.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

  const totalCatalogUnits = confirmation.items.reduce((sum, item) => sum + item.quantity, 0);
  const totalLines = confirmation.items.length + confirmation.customItems.length;

  const whatsappConfirmedUrl = buildWhatsAppUrl(
    [
      `Hello Isange Hardware, I just submitted Official Quote Request ${confirmation.quoteReference}.`,
      `Client: ${confirmation.customer.fullName}${confirmation.customer.companyName ? ` (${confirmation.customer.companyName})` : ""}`,
      confirmation.customer.tinNumber ? `RRA TIN: ${confirmation.customer.tinNumber}` : null,
      `Fulfillment: ${confirmation.customer.fulfillmentMethod || "Delivery"} — ${confirmation.customer.deliveryLocation}`,
      `Lines: ${confirmation.items.length} catalog + ${confirmation.customItems.length} custom BOQ`,
      "Please verify stock availability and issue our itemised RWF proforma.",
    ]
      .filter(Boolean)
      .join("\n"),
  );

  const mailtoHref = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
    `Quote Request ${confirmation.quoteReference} — ${confirmation.customer.companyName || confirmation.customer.fullName}`,
  )}`;

  async function handleCopyReference() {
    try {
      await navigator.clipboard.writeText(confirmation.quoteReference);
      setCopiedRef(true);
      window.setTimeout(() => setCopiedRef(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  }

  async function handleShareFiles() {
    if (typeof navigator !== "undefined" && navigator.canShare?.({ files: attachments })) {
      try {
        await navigator.share({
          files: attachments,
          title: `Quote ${confirmation.quoteReference}`,
          text: `Quote Reference ${confirmation.quoteReference} — BOQ files for Isange Hardware`,
        });
        return;
      } catch {
        // User cancelled or share failed; display fallback note
      }
    }
    setShareFallback(true);
  }

  function handleExportCsv() {
    downloadBoqCsv(
      `${confirmation.quoteReference}-BOQ.csv`,
      confirmation.items.map((item) => {
        const product = PRODUCT_BY_ID.get(item.productId);
        const bulkEligible = Boolean(
          product && product.bulkDiscountPercent > 0 && item.quantity >= product.bulkMinQty,
        );
        return {
          sku: item.sku,
          name: item.name,
          unit: item.unit,
          quantity: item.quantity,
          bulkEligible,
        };
      }),
      confirmation.customItems,
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8 print:max-w-none print:p-0">
      {/* Status Banner + Action Bar (hidden when printing) */}
      <div className="mb-5 overflow-hidden rounded-lg border border-emerald-200 bg-white shadow-subtle print:hidden">
        <div className="flex flex-col gap-4 bg-emerald-50/80 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
            <div>
              <p className="font-display text-base font-bold text-ink">
                Quote request sent — Ref{" "}
                <span className="font-mono text-emerald-800">{confirmation.quoteReference}</span>
              </p>
              <p className="mt-0.5 text-xs text-muted">
                Received by our Gisozi procurement desk ({SITE_CONFIG.email}). Expect your itemised
                RWF &amp; EBM proforma within <strong className="text-ink">2 business hours</strong>.
              </p>
            </div>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <a
              href={whatsappConfirmedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-sm"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Fast-Track WhatsApp
            </a>
            <button type="button" onClick={() => window.print()} className="btn btn-dark btn-sm">
              <Printer className="h-3.5 w-3.5" />
              Print / Save PDF
            </button>
            <button type="button" onClick={handleExportCsv} className="btn btn-outline btn-sm">
              <Download className="h-3.5 w-3.5" />
              CSV
            </button>
          </div>
        </div>

        {/* 3-Step Delivery & Pricing Timeline */}
        <ol className="grid grid-cols-1 divide-y divide-line border-t border-emerald-100 text-xs sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <li className="flex items-start gap-2.5 px-4 py-3">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-700 text-white">
              <Check className="h-3 w-3" />
            </span>
            <div>
              <p className="font-display font-bold text-ink">1. Request Received</p>
              <p className="mt-0.5 text-muted">
                Schedule{attachments.length > 0 ? ` + ${attachments.length} attached file(s)` : ""}{" "}
                emailed to our Gisozi counter.
              </p>
            </div>
          </li>
          <li className="flex items-start gap-2.5 bg-paper/60 px-4 py-3">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ink font-mono text-[10px] font-bold text-white">
              2
            </span>
            <div>
              <p className="font-display font-bold text-ink">2. Stock &amp; RWF Proforma</p>
              <p className="mt-0.5 text-muted">
                We confirm stock, bulk rates &amp; transport within 2 business hours.
              </p>
            </div>
          </li>
          <li className="flex items-start gap-2.5 px-4 py-3">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-line-strong bg-white font-mono text-[10px] font-bold text-muted">
              3
            </span>
            <div>
              <p className="font-display font-bold text-ink">3. Approve &amp; Dispatch</p>
              <p className="mt-0.5 text-muted">
                Same-day Kigali truck, next-day upcountry, or direct Gisozi yard loading.
              </p>
            </div>
          </li>
        </ol>
      </div>

      {/* Printable Official A4 Document */}
      <article className="overflow-hidden rounded-lg border border-line bg-white shadow-subtle print:rounded-none print:border-0 print:shadow-none">
        {/* Document Letterhead */}
        <div className="border-b-4 border-brand bg-white px-6 py-6 sm:px-8 sm:py-7">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
            <div className="flex items-start gap-4">
              <Image
                src="/images/isange-logo.png"
                alt="Isange Hardware Ltd"
                width={770}
                height={534}
                className="h-14 w-auto object-contain"
              />
              <div className="text-xs leading-relaxed text-muted">
                <p className="font-display text-base font-bold text-ink">{SITE_CONFIG.legalName}</p>
                <p>{SITE_CONFIG.location}</p>
                <p>{SITE_CONFIG.landmark}</p>
                <p className="font-mono text-ink">
                  {SITE_CONFIG.phoneDisplay} / {SITE_CONFIG.secondaryPhoneDisplay} ·{" "}
                  {SITE_CONFIG.email}
                </p>
              </div>
            </div>

            <div className="sm:text-right">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-brand">
                Official Request Document
              </p>
              <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-ink">
                PROFORMA QUOTE REQUEST
              </h2>

              <div className="mt-3 inline-flex items-center gap-2 rounded border border-line-strong bg-paper px-3 py-1.5">
                <span className="font-mono text-sm font-bold text-ink">
                  {confirmation.quoteReference}
                </span>
                <button
                  type="button"
                  onClick={handleCopyReference}
                  aria-label="Copy quote reference"
                  className="inline-flex cursor-pointer items-center gap-1 rounded px-1.5 py-1 text-xs font-medium text-muted transition-colors hover:bg-concrete hover:text-ink print:hidden"
                >
                  {copiedRef ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-700" />
                      <span className="text-emerald-700">Copied</span>
                    </>
                  ) : (
                    <ClipboardCopy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Document Metadata Strip */}
          <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-line pt-4 text-xs sm:grid-cols-4">
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-wider text-muted">
                Date Issued
              </dt>
              <dd className="mt-0.5 font-mono font-semibold text-ink">
                {formatDate(submittedDate)}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-wider text-muted">
                Request Valid Until
              </dt>
              <dd className="mt-0.5 font-mono font-semibold text-ink">
                {formatDate(validUntilDate)}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-wider text-muted">
                Currency &amp; Tax
              </dt>
              <dd className="mt-0.5 font-semibold text-ink">RWF · EBM VAT Ready</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-wider text-muted">Status</dt>
              <dd className="mt-0.5 font-semibold text-emerald-700">Queued for Counter Pricing</dd>
            </div>
          </dl>
        </div>

        {/* Client & Logistics Details */}
        <div className="grid grid-cols-1 divide-y divide-line border-b border-line bg-paper sm:grid-cols-2 sm:divide-x sm:divide-y-0">
          <div className="px-6 py-5 sm:px-8">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
              Prepared For (Client)
            </h3>
            <dl className="mt-3 space-y-1.5 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Contact</dt>
                <dd className="text-right font-semibold text-ink">
                  {confirmation.customer.fullName}
                </dd>
              </div>
              {confirmation.customer.companyName ? (
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Company / Site</dt>
                  <dd className="text-right font-semibold text-ink">
                    {confirmation.customer.companyName}
                  </dd>
                </div>
              ) : null}
              {confirmation.customer.tinNumber ? (
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">RRA TIN (EBM)</dt>
                  <dd className="text-right font-mono font-semibold text-ink">
                    {confirmation.customer.tinNumber}
                  </dd>
                </div>
              ) : null}
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Phone / WhatsApp</dt>
                <dd className="text-right font-mono font-semibold text-ink">
                  {confirmation.customer.phone}
                </dd>
              </div>
              {confirmation.customer.email ? (
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Email</dt>
                  <dd className="text-right font-mono text-xs text-ink">
                    {confirmation.customer.email}
                  </dd>
                </div>
              ) : null}
            </dl>
          </div>

          <div className="px-6 py-5 sm:px-8">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
              Fulfillment &amp; Project Terms
            </h3>
            <dl className="mt-3 space-y-1.5 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Fulfillment</dt>
                <dd className="text-right font-semibold text-ink">
                  {confirmation.customer.fulfillmentMethod || "Site Delivery"}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Location</dt>
                <dd className="text-right font-medium text-ink">
                  {confirmation.customer.deliveryLocation}
                </dd>
              </div>
              {confirmation.customer.truckAccess ? (
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Vehicle / Access</dt>
                  <dd className="text-right font-medium text-ink">
                    {confirmation.customer.truckAccess}
                  </dd>
                </div>
              ) : null}
              {confirmation.customer.projectType ? (
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Project Type</dt>
                  <dd className="text-right font-medium text-ink">
                    {confirmation.customer.projectType}
                  </dd>
                </div>
              ) : null}
              {confirmation.customer.paymentPreference ? (
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Payment Method</dt>
                  <dd className="text-right font-medium text-ink">
                    {confirmation.customer.paymentPreference}
                  </dd>
                </div>
              ) : null}
              {confirmation.customer.neededByDate ? (
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Target Delivery</dt>
                  <dd className="text-right font-mono font-semibold text-ink">
                    {confirmation.customer.neededByDate}
                  </dd>
                </div>
              ) : null}
            </dl>
          </div>
        </div>

        {/* Bill of Quantities Schedule Table */}
        <div className="px-6 py-6 sm:px-8">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="font-display text-base font-bold text-ink">
              Bill of Quantities (Material Schedule)
            </h3>
            <span className="font-mono text-xs text-muted">
              {totalLines} {totalLines === 1 ? "line" : "lines"}
              {totalCatalogUnits > 0 ? ` · ${totalCatalogUnits} catalog units` : ""}
            </span>
          </div>

          {totalLines > 0 ? (
            <div className="mt-3 overflow-x-auto rounded-md border border-line">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-line bg-ink font-mono text-[11px] uppercase tracking-wider text-white">
                  <tr>
                    <th className="w-12 px-3 py-2.5 font-semibold">#</th>
                    <th className="px-3 py-2.5 font-semibold">SKU / Source</th>
                    <th className="px-3 py-2.5 font-semibold">Material Description</th>
                    <th className="px-3 py-2.5 text-right font-semibold">Qty</th>
                    <th className="px-3 py-2.5 text-right font-semibold">Rate Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {confirmation.items.map((item, idx) => {
                    const product = PRODUCT_BY_ID.get(item.productId);
                    const bulkEligible = Boolean(
                      product &&
                        product.bulkDiscountPercent > 0 &&
                        item.quantity >= product.bulkMinQty,
                    );
                    return (
                      <tr key={item.productId} className="odd:bg-white even:bg-paper/60">
                        <td className="px-3 py-3 font-mono text-xs text-muted">
                          {String(idx + 1).padStart(2, "0")}
                        </td>
                        <td className="px-3 py-3 font-mono text-xs text-ink">{item.sku}</td>
                        <td className="px-3 py-3">
                          <p className="font-semibold text-ink">{item.name}</p>
                          <p className="text-xs text-muted">Unit: {item.unit}</p>
                        </td>
                        <td className="px-3 py-3 text-right font-mono font-bold tabular-nums text-ink">
                          {item.quantity}
                        </td>
                        <td className="px-3 py-3 text-right">
                          {bulkEligible ? (
                            <span className="inline-block rounded bg-emerald-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-800 ring-1 ring-emerald-200">
                              Bulk Rate Tier
                            </span>
                          ) : (
                            <span className="font-mono text-xs text-muted">To Quote (RWF)</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}

                  {confirmation.customItems.map((item, idx) => (
                    <tr
                      key={`${item.description}-${idx}`}
                      className="odd:bg-white even:bg-paper/60"
                    >
                      <td className="px-3 py-3 font-mono text-xs text-muted">
                        {String(confirmation.items.length + idx + 1).padStart(2, "0")}
                      </td>
                      <td className="px-3 py-3 font-mono text-xs text-brand">CUSTOM BOQ</td>
                      <td className="px-3 py-3 font-medium text-ink">{item.description}</td>
                      <td className="px-3 py-3 text-right font-mono font-bold text-ink">
                        {item.quantity}
                      </td>
                      <td className="px-3 py-3 text-right font-mono text-xs text-muted">
                        To Quote (RWF)
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}

          {/* Notes */}
          {confirmation.customer.notes ? (
            <div className="mt-5 rounded-md border border-line bg-paper p-4">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted">
                BOQ Notes &amp; Site Instructions
              </p>
              <p className="mt-1.5 whitespace-pre-line text-sm text-ink">
                {confirmation.customer.notes}
              </p>
            </div>
          ) : null}

          {/* Attached BOQ Files Confirmation */}
          {attachments.length > 0 ? (
            <div className="mt-5 rounded-md border border-emerald-200 border-l-4 border-l-emerald-600 bg-emerald-50/40 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-display text-sm font-bold text-ink">
                  Attached BOQ / Drawing Files ({attachments.length})
                </h4>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-800">
                  <Check className="h-3 w-3" />
                  Delivered with your quote email
                </span>
              </div>
              <ul className="mt-2 space-y-1 text-xs text-ink/80">
                {attachments.map((file) => (
                  <li key={file.name} className="font-mono">
                    • {file.name} ({Math.max(1, Math.round(file.size / 1024))} KB)
                  </li>
                ))}
              </ul>
              <div className="mt-3 flex flex-wrap items-center gap-2.5 print:hidden">
                <button
                  type="button"
                  onClick={handleShareFiles}
                  className="btn btn-outline btn-sm"
                >
                  <Share2 className="h-3.5 w-3.5" />
                  Also Share Copy
                </button>
                <a href={mailtoHref} className="btn btn-outline btn-sm">
                  <Mail className="h-3.5 w-3.5" />
                  Send Extra Files by Email
                </a>
              </div>
              {shareFallback ? (
                <p className="mt-2 text-xs font-medium text-ink print:hidden">
                  Mention ref <span className="font-mono font-semibold">{confirmation.quoteReference}</span>{" "}
                  if sending additional files to{" "}
                  <a href={mailtoHref} className="font-mono underline decoration-brand">
                    {SITE_CONFIG.email}
                  </a>{" "}
                  or WhatsApp <span className="font-mono">{SITE_CONFIG.phoneDisplay}</span>.
                </p>
              ) : null}
            </div>
          ) : null}

          {/* Commercial Terms & Sign-off Block */}
          <div className="mt-6 grid grid-cols-1 gap-6 border-t border-line pt-5 text-xs text-muted sm:grid-cols-2">
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-ink">
                Proforma &amp; Delivery Terms
              </p>
              <ul className="mt-2 space-y-1 leading-relaxed">
                <li>• Itemised unit prices in RWF and VAT breakdown are confirmed on our signed proforma.</li>
                <li>• Official RRA EBM VAT invoices issued upon order confirmation.</li>
                <li>• Delivery fee depends on zone, tonnage, and offloading access.</li>
              </ul>
            </div>
            <div className="flex flex-col justify-between rounded-md border border-line bg-paper p-4">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-ink">
                Gisozi Procurement Desk Verification
              </p>
              <div className="mt-5 grid grid-cols-2 gap-4 border-t border-dashed border-line-strong pt-2 text-[11px]">
                <span>Issued by: Isange Sales Desk</span>
                <span className="text-right">Stamp / Signature</span>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Bottom Navigation (hidden in print) */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <button type="button" onClick={onStartNew} className="btn btn-outline btn-sm">
          <Plus className="h-3.5 w-3.5" />
          Start Another Quote Request
        </button>
        <Link
          href="/catalog"
          onClick={onStartNew}
          className="font-display text-sm font-semibold text-ink underline decoration-brand decoration-2 underline-offset-4 hover:text-brand"
        >
          Return to Product Catalog →
        </Link>
      </div>
    </div>
  );
}
