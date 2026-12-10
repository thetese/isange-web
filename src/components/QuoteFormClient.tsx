"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  ClipboardCopy,
  MessageCircle,
  Minus,
  Paperclip,
  Plus,
  Printer,
  Send,
  Share2,
  Trash2,
} from "lucide-react";
import { useQuoteCart } from "@/context/QuoteCartContext";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/lib/site-config";

interface CustomBoqLine {
  id: string;
  description: string;
  quantity: string;
}

interface QuoteConfirmation {
  quoteReference: string;
  submittedAt: string;
  customer: {
    fullName: string;
    companyName: string;
    phone: string;
    email: string;
    deliveryLocation: string;
    projectType: string;
    neededByDate: string;
    notes: string;
  };
  items: Array<{
    productId: string;
    sku: string;
    name: string;
    unit: string;
    quantity: number;
    unitPriceRwf: number;
    discountPercent: number;
    lineSavingsRwf: number;
    lineTotalRwf: number;
  }>;
  customItems: Array<{ description: string; quantity: string }>;
  totals: {
    subtotalRwf: number;
    totalSavingsRwf: number;
    estimatedTotalRwf: number;
  };
}

const MAX_ATTACHMENT_COUNT = 5;
const MAX_ATTACHMENT_BYTES = 10 * 1024 * 1024;

const DELIVERY_AREAS = [
  "Gasabo — Gisozi / Kagugu / Kacyiru",
  "Gasabo — Kimironko / Kibagabaga / Nyarutarama",
  "Nyarugenge — CBD / Muhima / Nyamirambo",
  "Kicukiro — Kagarama / Niboye / Kanombe / Masaka",
  "Yard Pickup — Isange Depot (Gisozi)",
  "Upcountry — Musanze / Rubavu / Huye / Rwamagana / Bugesera",
];

const PROJECT_TYPES = [
  "Residential House / Villa",
  "Commercial / Apartment Building",
  "Renovation & Finishing",
  "Plumbing / Electrical Subcontract",
  "Institutional / NGO / Government Tender",
];

export function QuoteFormClient() {
  const {
    resolvedItems,
    totalUnits,
    updateQuantity,
    removeItem,
    clearCart,
  } = useQuoteCart();

  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [deliveryLocation, setDeliveryLocation] = useState(DELIVERY_AREAS[0]);
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const [neededByDate, setNeededByDate] = useState("");
  const [notes, setNotes] = useState("");

  const [customDescription, setCustomDescription] = useState("");
  const [customQuantity, setCustomQuantity] = useState("");
  const [customItems, setCustomItems] = useState<CustomBoqLine[]>([]);
  const [attachments, setAttachments] = useState<File[]>([]);
  const [fileError, setFileError] = useState<string | null>(null);
  const [shareFallback, setShareFallback] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<QuoteConfirmation | null>(null);
  const [copiedRef, setCopiedRef] = useState(false);

  useEffect(() => {
    const calc = new URLSearchParams(window.location.search).get("calc");
    if (calc) {
      setNotes((prev) => {
        if (prev.includes(calc)) return prev;
        return prev ? `${prev}\n${calc}` : calc;
      });
    }
  }, []);

  function handleAddCustomItem() {
    const desc = customDescription.trim();
    if (!desc) return;
    setCustomItems((prev) => [
      ...prev,
      {
        id: `custom-${Date.now()}-${prev.length}`,
        description: desc,
        quantity: customQuantity.trim() || "1",
      },
    ]);
    setCustomDescription("");
    setCustomQuantity("");
  }

  function handleRemoveCustomItem(id: string) {
    setCustomItems((prev) => prev.filter((item) => item.id !== id));
  }

  function handleFilesChange(event: React.ChangeEvent<HTMLInputElement>) {
    const chosen = Array.from(event.target.files ?? []);
    event.target.value = "";
    if (chosen.length === 0) return;

    const existingNames = new Set(attachments.map((file) => file.name));
    const uniqueIncoming = chosen.filter((file) => !existingNames.has(file.name));
    const combined = [...attachments, ...uniqueIncoming];
    const totalBytes = combined.reduce((sum, file) => sum + file.size, 0);

    if (combined.length > MAX_ATTACHMENT_COUNT || totalBytes > MAX_ATTACHMENT_BYTES) {
      setFileError("Attach up to 5 files, 10 MB total.");
      return;
    }

    setFileError(null);
    setAttachments(combined);
  }

  function handleRemoveAttachment(fileName: string) {
    setFileError(null);
    setAttachments((prev) => prev.filter((file) => file.name !== fileName));
  }

  function buildFullWhatsAppSummary(refCode?: string) {
    const header = refCode
      ? `Hello Isange Hardware, Quote Reference: ${refCode}`
      : "Hello Isange Hardware (Gisozi), please prepare an official itemised proforma quote:";

    const contactLines = [
      fullName.trim() ? `Name: ${fullName.trim()}` : null,
      companyName.trim() ? `Company: ${companyName.trim()}` : null,
      phone.trim() ? `Phone: ${phone.trim()}` : null,
      `Delivery: ${deliveryLocation}`,
      `Project: ${projectType}`,
      neededByDate ? `Needed By: ${neededByDate}` : null,
    ].filter(Boolean);

    const catalogLines = resolvedItems.map(
      (item, idx) =>
        `${idx + 1}. ${item.product.name} [${item.product.sku}] — ${item.quantity} × ${item.product.unit}`,
    );

    const customLines = customItems.map(
      (item, idx) =>
        `${catalogLines.length + idx + 1}. [Custom BOQ] ${item.description} (${item.quantity})`,
    );

    const sections = [header, contactLines.join("\n")];
    if (catalogLines.length > 0 || customLines.length > 0) {
      sections.push(["Items:", ...catalogLines, ...customLines].join("\n"));
    }
    if (notes.trim()) {
      sections.push(`BOQ / Notes: ${notes.trim()}`);
    }
    if (attachments.length > 0) {
      sections.push(`Attached BOQ files: ${attachments.map((file) => file.name).join(", ")}`);
    }

    return sections.join("\n\n");
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);

    if (!fullName.trim() || !phone.trim()) {
      setErrorMessage("Please enter your full name and phone / WhatsApp number.");
      return;
    }

    if (
      resolvedItems.length === 0 &&
      customItems.length === 0 &&
      !notes.trim() &&
      attachments.length === 0
    ) {
      setErrorMessage(
        "Add at least one product from the catalog, a custom BOQ item, an attached file, or enter your material notes below.",
      );
      return;
    }

    const attachmentNote =
      attachments.length > 0
        ? `Attached files (to share): ${attachments.map((file) => file.name).join(", ")}`
        : "";
    const outgoingNotes = [notes.trim(), attachmentNote].filter(Boolean).join("\n");

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          companyName: companyName.trim(),
          phone: phone.trim(),
          email: email.trim(),
          deliveryLocation,
          projectType,
          neededByDate,
          notes: outgoingNotes,
          items: resolvedItems.map((item) => ({
            productId: item.product.id,
            quantity: item.quantity,
          })),
          customItems: customItems.map(({ description, quantity }) => ({
            description,
            quantity,
          })),
        }),
      });

      const data = (await response.json()) as QuoteConfirmation & { error?: string };
      if (!response.ok) {
        setErrorMessage(data.error ?? "Unable to submit quote request. Please try again.");
        return;
      }

      setConfirmation(data);
      clearCart();
      setCustomItems([]);
    } catch {
      setErrorMessage("Network error while submitting quote request. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleCopyReference(refCode: string) {
    try {
      await navigator.clipboard.writeText(refCode);
      setCopiedRef(true);
      window.setTimeout(() => setCopiedRef(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  }

  async function handleShareFiles(refCode: string) {
    if (typeof navigator !== "undefined" && navigator.canShare?.({ files: attachments })) {
      try {
        await navigator.share({
          files: attachments,
          title: `Quote ${refCode}`,
          text: `Quote Reference ${refCode} — BOQ files for Isange Hardware`,
        });
        return;
      } catch {
        // Ignore share errors or user cancel and show fallback info
      }
    }
    setShareFallback(true);
  }

  if (confirmation) {
    const whatsappConfirmedUrl = buildWhatsAppUrl(
      `Hello Isange Hardware, I just submitted Quote Request ${confirmation.quoteReference} for ${confirmation.customer.fullName} (${confirmation.customer.deliveryLocation}). Please confirm stock availability and send our itemised RWF proforma.`,
    );
    const mailtoHref = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(confirmation.quoteReference)}`;

    return (
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="card animate-fade-up overflow-hidden rounded-3xl shadow-lift">
          <div className="relative isolate flex flex-col gap-5 overflow-hidden bg-linear-to-br from-emerald-500 to-emerald-700 px-6 py-7 text-white sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-20 -z-10 h-56 w-56 rounded-full bg-white/15 blur-3xl"
            />
            <div className="flex items-start gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white ring-1 ring-white/30">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <div>
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-white/80">
                  Quote Request Logged
                </span>
                <h2 className="mt-1 font-display font-wide text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  Proforma Request Received
                </h2>
                <p className="mt-1 text-sm text-white/90">
                  Our Gisozi procurement desk will verify stock and send your itemised RWF proforma
                  within 2 business hours.
                </p>
              </div>
            </div>

            <div className="shrink-0 rounded-xl bg-white/95 px-4 py-3 text-left text-ink shadow-soft ring-1 ring-white/40 sm:text-right">
              <span className="block font-mono text-[10px] font-bold uppercase tracking-wider text-muted">
                Quote Reference
              </span>
              <div className="mt-1 flex items-center gap-2">
                <span className="whitespace-nowrap font-mono text-base font-bold text-ink">
                  {confirmation.quoteReference}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopyReference(confirmation.quoteReference)}
                  aria-label="Copy quote reference"
                  className="cursor-pointer rounded-lg p-1.5 text-ink transition-colors hover:bg-ink/10"
                >
                  {copiedRef ? (
                    <Check className="h-4 w-4 text-emerald-700" />
                  ) : (
                    <ClipboardCopy className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-8">
            <div className="grid grid-cols-1 gap-4 rounded-2xl border border-line bg-concrete/70 p-5 text-sm sm:grid-cols-3">
              <div>
                <span className="block font-mono text-[11px] uppercase tracking-wider text-muted">
                  Contact
                </span>
                <span className="mt-0.5 block font-semibold text-ink">
                  {confirmation.customer.fullName}
                </span>
                {confirmation.customer.companyName ? (
                  <span className="block text-xs text-muted">
                    {confirmation.customer.companyName}
                  </span>
                ) : null}
                <span className="mt-0.5 block font-mono text-xs text-muted">
                  {confirmation.customer.phone}
                </span>
              </div>
              <div>
                <span className="block font-mono text-[11px] uppercase tracking-wider text-muted">
                  Delivery / Pickup
                </span>
                <span className="mt-0.5 block font-semibold text-ink">
                  {confirmation.customer.deliveryLocation}
                </span>
              </div>
              <div>
                <span className="block font-mono text-[11px] uppercase tracking-wider text-muted">
                  Project Type
                </span>
                <span className="mt-0.5 block font-semibold text-ink">
                  {confirmation.customer.projectType}
                </span>
              </div>
            </div>

            {confirmation.items.length > 0 ? (
              <div className="mt-6 overflow-x-auto rounded-2xl border border-line">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-line bg-concrete font-mono text-[11px] uppercase tracking-wider text-muted">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Item / SKU</th>
                      <th className="px-4 py-3 text-right font-semibold">Qty</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {confirmation.items.map((item) => (
                      <tr key={item.productId} className="transition-colors hover:bg-concrete/60">
                        <td className="px-4 py-3">
                          <p className="font-semibold text-ink">{item.name}</p>
                          <p className="font-mono text-xs text-muted">{item.sku}</p>
                        </td>
                        <td className="px-4 py-3 text-right font-mono">
                          {item.quantity} {item.unit}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}

            {confirmation.customItems.length > 0 ? (
              <div className="mt-5 rounded-2xl border border-line p-5">
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted">
                  Additional Unlisted BOQ Items
                </h3>
                <ul className="mt-2 space-y-1.5 text-sm text-ink">
                  {confirmation.customItems.map((item, idx) => (
                    <li key={`${item.description}-${idx}`} className="flex justify-between gap-4">
                      <span>{item.description}</span>
                      <span className="font-mono font-semibold">{item.quantity}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {attachments.length > 0 ? (
              <div className="card mt-6 border-brand/20 bg-brand/[0.03] p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-bold tracking-tight text-ink">
                    Send your {attachments.length} BOQ file(s)
                  </h3>
                  <span className="rounded-full bg-ink px-2.5 py-0.5 font-mono text-xs font-semibold text-white">
                    {confirmation.quoteReference}
                  </span>
                </div>
                <ul className="mt-2 space-y-1 text-xs text-muted">
                  {attachments.map((file) => (
                    <li key={file.name} className="font-mono">
                      • {file.name} ({Math.max(1, Math.round(file.size / 1024))} KB)
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => handleShareFiles(confirmation.quoteReference)}
                  className="btn btn-primary btn-sm mt-3"
                >
                  <Share2 className="h-4 w-4" />
                  Share files
                </button>
                <p className={`mt-2 text-xs ${shareFallback ? "font-semibold text-ink" : "text-muted"}`}>
                  Or attach them in an email to{" "}
                  <a
                    href={mailtoHref}
                    className="font-mono font-semibold text-ink underline decoration-brand decoration-2 underline-offset-2"
                  >
                    {SITE_CONFIG.email}
                  </a>{" "}
                  or WhatsApp <span className="font-mono">{SITE_CONFIG.phoneDisplay}</span>.
                </p>
              </div>
            ) : null}

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6">
              <div className="flex flex-wrap gap-3">
                <a
                  href={whatsappConfirmedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                >
                  <MessageCircle className="h-4 w-4" />
                  Fast-Track on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="btn btn-outline"
                >
                  <Printer className="h-4 w-4" />
                  Print Summary
                </button>
              </div>
              <Link
                href="/catalog"
                onClick={() => {
                  setConfirmation(null);
                  setAttachments([]);
                }}
                className="font-display text-sm font-semibold tracking-tight text-ink underline decoration-brand decoration-2 underline-offset-4 transition-colors hover:text-brand"
              >
                Browse More Hardware →
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Column: Selected Quote List + Unlisted BOQ & Files */}
        <div className="lg:col-span-5 space-y-6">
          <div className="card overflow-hidden shadow-soft">
            <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4 sm:px-7 sm:py-5">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink font-mono text-xs font-semibold text-white shadow-soft">
                  01
                </span>
                <div>
                  <h2 className="font-display text-lg font-bold tracking-tight text-ink sm:text-xl">
                    Selected Catalog Items
                  </h2>
                  <p className="text-xs text-muted">
                    Adjust quantities for your project schedule
                  </p>
                </div>
              </div>
              <Link
                href="/catalog"
                className="chip shrink-0 transition-colors hover:border-brand/40 hover:text-brand"
              >
                + Add More
              </Link>
            </div>

            <div className="p-5 sm:p-7">
              {resolvedItems.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-line bg-concrete/50 px-4 py-8 text-center">
                  <p className="text-sm text-muted">No catalog items in your Quote List yet.</p>
                  <p className="mt-1 text-xs text-muted">
                    Add catalog items or enter custom BOQ lines and attachments below.
                  </p>
                  <Link href="/catalog" className="btn btn-dark btn-sm mt-4">
                    Browse Hardware Catalog
                  </Link>
                </div>
              ) : (
                <div className="divide-y divide-line">
                  {resolvedItems.map((item) => (
                    <div key={item.product.id} className="flex gap-3 py-3.5 first:pt-0">
                      <div className="relative h-14 w-16 shrink-0 overflow-hidden rounded-xl border border-line bg-concrete">
                        <Image
                          src={item.product.image}
                          alt={item.product.name}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <p className="font-display text-sm font-semibold leading-snug tracking-tight text-ink line-clamp-2">
                            {item.product.name}
                          </p>
                          <button
                            type="button"
                            onClick={() => removeItem(item.product.id)}
                            aria-label={`Remove ${item.product.name}`}
                            className="cursor-pointer rounded-lg p-1.5 text-muted transition-colors hover:bg-red-50 hover:text-red-600"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <p className="mt-0.5 font-mono text-[11px] text-muted">
                          {item.product.sku} • per {item.product.unit}
                        </p>
                        <div className="mt-2 flex items-center justify-between">
                          <div className="inline-flex h-11 items-center rounded-full border border-line bg-white p-1">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                              aria-label="Decrease quantity"
                              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-ink transition-colors hover:bg-concrete"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="flex min-w-9 items-center justify-center font-mono text-sm font-semibold tabular-nums text-ink">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                              aria-label="Increase quantity"
                              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-ink transition-colors hover:bg-concrete"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <span className="font-mono text-xs font-semibold text-muted">
                            {item.quantity} × {item.product.unit}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}

                  <div className="pt-4 text-sm text-muted">
                    <span className="font-mono font-bold text-ink">
                      {resolvedItems.length} {resolvedItems.length === 1 ? "item" : "items"} ·{" "}
                      {totalUnits} {totalUnits === 1 ? "unit" : "units"}
                    </span>{" "}
                    — itemised RWF pricing returned on your proforma.
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="card overflow-hidden bg-concrete/60 shadow-soft">
            <div className="flex items-center gap-3 border-b border-line px-5 py-4 sm:px-7 sm:py-5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink font-mono text-xs font-semibold text-white shadow-soft">
                02
              </span>
              <div>
                <h2 className="font-display text-lg font-bold tracking-tight text-ink sm:text-xl">
                  Add Unlisted Materials &amp; BOQ Files
                </h2>
                <p className="text-xs text-muted">
                  Add custom sizes, bar bending schedules, or attach your BOQ or photo of a list.
                </p>
              </div>
            </div>

            <div className="space-y-4 p-5 sm:p-7">
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-12">
                <input
                  type="text"
                  value={customDescription}
                  onChange={(e) => setCustomDescription(e.target.value)}
                  placeholder="e.g. Binding wire 25kg roll or Y16 rebar"
                  aria-label="Custom material description"
                  className="input sm:col-span-6"
                />
                <input
                  type="text"
                  value={customQuantity}
                  onChange={(e) => setCustomQuantity(e.target.value)}
                  placeholder="Qty (e.g. 20)"
                  aria-label="Custom material quantity"
                  className="input sm:col-span-4"
                />
                <button
                  type="button"
                  onClick={handleAddCustomItem}
                  className="btn btn-dark h-12 sm:col-span-2"
                >
                  Add
                </button>
              </div>

              {customItems.length > 0 ? (
                <ul className="divide-y divide-line rounded-xl border border-line bg-white px-4">
                  {customItems.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between gap-2 py-2.5 text-sm text-ink"
                    >
                      <span className="font-medium">{item.description}</span>
                      <div className="flex shrink-0 items-center gap-2.5">
                        <span className="font-mono font-semibold text-muted">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveCustomItem(item.id)}
                          aria-label="Remove custom BOQ item"
                          className="cursor-pointer rounded-lg p-1.5 text-muted transition-colors hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : null}

              <div className="border-t border-line pt-5">
                <input
                  id="boq-files"
                  type="file"
                  multiple
                  accept=".pdf,.doc,.docx,.xls,.xlsx,.csv,.jpg,.jpeg,.png,.heic"
                  onChange={handleFilesChange}
                  className="peer sr-only"
                />
                <label
                  htmlFor="boq-files"
                  className="flex w-full cursor-pointer flex-col items-center justify-center gap-2.5 rounded-2xl border-2 border-dashed border-line bg-white/70 px-4 py-6 text-center font-display text-sm font-semibold tracking-tight text-ink transition-colors hover:border-brand/50 hover:bg-brand/5 peer-focus-visible:border-brand/60 peer-focus-visible:ring-4 peer-focus-visible:ring-brand/15"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand/10 text-brand">
                    <Paperclip className="h-4 w-4" />
                  </span>
                  Attach BOQ / drawings / photo of list
                </label>

                {fileError ? (
                  <p role="alert" className="mt-2 text-xs font-semibold text-red-600">
                    {fileError}
                  </p>
                ) : null}

                {attachments.length > 0 ? (
                  <ul className="mt-3 divide-y divide-line rounded-xl border border-line bg-white px-4">
                    {attachments.map((file) => (
                      <li
                        key={file.name}
                        className="flex items-center justify-between gap-2 py-2.5 text-xs text-ink"
                      >
                        <span className="truncate font-medium">{file.name}</span>
                        <div className="flex shrink-0 items-center gap-2.5">
                          <span className="font-mono text-muted">
                            {Math.max(1, Math.round(file.size / 1024))} KB
                          </span>
                          <button
                            type="button"
                            onClick={() => handleRemoveAttachment(file.name)}
                            aria-label="Remove attached file"
                            className="cursor-pointer rounded-lg p-1.5 text-muted transition-colors hover:bg-red-50 hover:text-red-600"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : null}

                <p className="mt-2 text-xs text-muted">
                  Files are shared with our sales desk by WhatsApp or email right after you submit.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Contractor / Customer Details Form */}
        <div className="lg:col-span-7">
          <form onSubmit={handleSubmit} className="card overflow-hidden shadow-soft">
            <div className="flex items-center gap-3 border-b border-line px-5 py-4 sm:px-7 sm:py-5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink font-mono text-xs font-semibold text-white shadow-soft">
                03
              </span>
              <div>
                <h2 className="font-display text-lg font-bold tracking-tight text-ink sm:text-xl">
                  Contractor &amp; Delivery Details
                </h2>
                <p className="text-xs text-muted">
                  Submit for an official RWF proforma quote reference, or send straight to our
                  Gisozi sales WhatsApp.
                </p>
              </div>
            </div>

            <div className="p-5 sm:p-7">
              {errorMessage ? (
                <div
                  role="alert"
                  className="mb-6 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                  <span>{errorMessage}</span>
                </div>
              ) : null}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="fullName" className="label">
                    Full Name *
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Jean Paul Habimana"
                    className="input mt-1.5"
                  />
                </div>

                <div>
                  <label htmlFor="companyName" className="label">
                    Company / Site Name (Optional)
                  </label>
                  <input
                    id="companyName"
                    name="companyName"
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="e.g. Kigali Build Partners Ltd"
                    className="input mt-1.5"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="label">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+250 788 ..."
                    className="input mt-1.5 font-mono"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="label">
                    Email for PDF Proforma (Optional)
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="procurement@company.rw"
                    className="input mt-1.5"
                  />
                </div>

                <div>
                  <label htmlFor="deliveryLocation" className="label">
                    Delivery Zone / Pickup *
                  </label>
                  <select
                    id="deliveryLocation"
                    name="deliveryLocation"
                    value={deliveryLocation}
                    onChange={(e) => setDeliveryLocation(e.target.value)}
                    className="input mt-1.5"
                  >
                    {DELIVERY_AREAS.map((area) => (
                      <option key={area} value={area}>
                        {area}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="projectType" className="label">
                    Project Category
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className="input mt-1.5"
                  >
                    {PROJECT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="neededByDate" className="label">
                    Target Site Delivery Date (Optional)
                  </label>
                  <input
                    id="neededByDate"
                    name="neededByDate"
                    type="date"
                    value={neededByDate}
                    onChange={(e) => setNeededByDate(e.target.value)}
                    className="input mt-1.5"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="notes" className="label">
                    BOQ Notes, Site Access Instructions, or Additional Items
                  </label>
                  <textarea
                    id="notes"
                    name="notes"
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Paste material requirements, truck access details, or TIN number for EBM VAT invoice..."
                    className="input mt-1.5 h-auto py-3"
                  />
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn-primary h-14 flex-1"
                >
                  <Send className="h-4 w-4" />
                  {isSubmitting ? "Submitting Quote Request..." : "Submit Official Quote Request"}
                </button>

                <a
                  href={buildWhatsAppUrl(buildFullWhatsAppSummary())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp h-14"
                >
                  <MessageCircle className="h-4 w-4" />
                  Send via WhatsApp
                </a>
              </div>

              <p className="mt-4 text-xs text-muted">
                Need immediate confirmation? Call our Gisozi counter directly at{" "}
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="font-mono font-bold text-ink underline decoration-brand decoration-2 underline-offset-4"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
                .
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
