"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  Check,
  ChevronDown,
  ClipboardList,
  Clock,
  Download,
  FileSpreadsheet,
  MapPin,
  MessageCircle,
  Minus,
  Paperclip,
  Phone,
  Plus,
  RotateCcw,
  Send,
  ShieldCheck,
  Tag,
  Trash2,
  Truck,
  Upload,
  Warehouse,
  X,
} from "lucide-react";
import { useQuoteCart } from "@/context/QuoteCartContext";
import { QuoteCatalogPicker } from "@/components/QuoteCatalogPicker";
import { downloadBoqCsv, QuoteProformaDocument } from "@/components/QuoteProformaDocument";
import { SmartImage } from "@/components/SmartImage";
import { Skeleton } from "@/components/ui/Skeleton";
import { Spinner } from "@/components/ui/Spinner";
import type { Quote } from "@/lib/quote";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/lib/site-config";

interface CustomBoqLine {
  id: string;
  description: string;
  quantity: string;
}

const DRAFT_STORAGE_KEY = "isange_quote_draft_v2";
const MAX_ATTACHMENT_COUNT = 5;
const MAX_ATTACHMENT_BYTES = 4 * 1024 * 1024;

const YARD_PICKUP_LABEL = "Yard Pickup — Isange Depot (Gisozi)";

const DELIVERY_SUGGESTIONS = [
  "Gisozi, Kigali",
  "Kacyiru, Kigali",
  "Kimironko, Kigali",
  "Kibagabaga, Kigali",
  "Nyarutarama, Kigali",
  "Kicukiro, Kigali",
  "Nyarugenge / CBD",
  "Nyamata (Bugesera)",
  "Musanze",
  "Huye",
  "Rubavu",
  "Rwamagana",
];

const TRUCK_ACCESS_OPTIONS = [
  "Standard Pickup (1–2 Ton)",
  "5-Ton Flatbed Truck",
  "Heavy Truck / 10-Ton+ (Wide Site Access)",
  "Narrow Road / Manual Offload Needed",
];

const PROJECT_TYPES = [
  "Residential House / Villa",
  "Commercial / Apartment Building",
  "Renovation & Finishing",
  "Plumbing / Electrical Subcontract",
  "Institutional / NGO / Government Tender",
];

const PAYMENT_PREFERENCES = [
  "Bank Transfer / EFT (Proforma Invoice)",
  "MTN MoMo / Airtel Money",
  "Corporate LPO / Institutional Tender",
  "Cash / Card at Gisozi Counter",
];

function parseBulkBoqText(raw: string, startIndex: number): CustomBoqLine[] {
  const lines = raw
    .split(/\r?\n/)
    .map((line) => line.replace(/^[\s•\-*]+/, "").trim())
    .filter(Boolean);

  return lines.map((line, idx) => {
    // Match trailing delimiter: "Y16 rebar - 50 pcs" or "Y16 rebar | 50" or "Y16 rebar, 50 pcs"
    const trailing = /^(.*?)\s*(?:-|–|—|\||:|,|\bx)\s*(\d+(?:\.\d+)?(?:\s*[a-zA-Z%/]+)?)$/i.exec(line);
    if (trailing && trailing[1].trim()) {
      return {
        id: `custom-${Date.now()}-${startIndex + idx}`,
        description: trailing[1].trim(),
        quantity: trailing[2].trim(),
      };
    }

    // Match leading quantity: "200 bags CIMERWA 42.5N" or "50x Y16 rebar"
    const leading =
      /^(\d+(?:\.\d+)?\s*(?:bags?|pcs?|pieces?|bars?|lengths?|rolls?|sheets?|boxes?|litres?|l|kg|t|tonnes?|m2|m3|m|sets?|units?|pairs?|x)?)\s+(?:of\s+)?(.+)$/i.exec(
        line,
      );
    if (leading && leading[2].trim()) {
      return {
        id: `custom-${Date.now()}-${startIndex + idx}`,
        description: leading[2].trim(),
        quantity: leading[1].replace(/x$/i, "").trim(),
      };
    }

    return {
      id: `custom-${Date.now()}-${startIndex + idx}`,
      description: line,
      quantity: "1",
    };
  });
}

export function QuoteFormClient() {
  const { resolvedItems, totalUnits, isHydrated, updateQuantity, removeItem, clearCart } =
    useQuoteCart();

  // Client & EBM fields
  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [tinNumber, setTinNumber] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  // Logistics & commercial fields
  const [fulfillmentMethod, setFulfillmentMethod] = useState<"Site Delivery" | "Gisozi Yard Pickup">(
    "Site Delivery",
  );
  const [deliveryZone, setDeliveryZone] = useState("");
  const [truckAccess, setTruckAccess] = useState(TRUCK_ACCESS_OPTIONS[0]);
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const [paymentPreference, setPaymentPreference] = useState(PAYMENT_PREFERENCES[0]);
  const [neededByDate, setNeededByDate] = useState("");
  const [notes, setNotes] = useState("");

  // Custom BOQ & files
  const [customMode, setCustomMode] = useState<"single" | "bulk">("single");
  const [customDescription, setCustomDescription] = useState("");
  const [customQuantity, setCustomQuantity] = useState("");
  const [bulkPasteText, setBulkPasteText] = useState("");
  const [customItems, setCustomItems] = useState<CustomBoqLine[]>([]);
  const [attachments, setAttachments] = useState<File[]>([]);
  const [fileError, setFileError] = useState<string | null>(null);
  const [isDraggingFiles, setIsDraggingFiles] = useState(false);

  // Submission state
  const [websiteTrap, setWebsiteTrap] = useState("");
  const [calcBanner, setCalcBanner] = useState<string | null>(null);
  const [showAdvancedDetails, setShowAdvancedDetails] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<Quote | null>(null);
  const [draftHydrated, setDraftHydrated] = useState(false);
  const [confirmClearList, setConfirmClearList] = useState(false);
  const errorAlertRef = useRef<HTMLDivElement | null>(null);

  const effectiveDeliveryLocation =
    fulfillmentMethod === "Gisozi Yard Pickup" ? YARD_PICKUP_LABEL : deliveryZone.trim();

  // Hydrate saved draft + calculator query parameter
  useEffect(() => {
    try {
      const saved = window.sessionStorage.getItem(DRAFT_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Record<string, unknown>;
        if (typeof parsed.fullName === "string") setFullName(parsed.fullName);
        if (typeof parsed.companyName === "string" && parsed.companyName) {
          setCompanyName(parsed.companyName);
          setShowAdvancedDetails(true);
        }
        if (typeof parsed.tinNumber === "string" && parsed.tinNumber) {
          setTinNumber(parsed.tinNumber);
          setShowAdvancedDetails(true);
        }
        if (typeof parsed.phone === "string") setPhone(parsed.phone);
        if (typeof parsed.email === "string") setEmail(parsed.email);
        if (
          parsed.fulfillmentMethod === "Site Delivery" ||
          parsed.fulfillmentMethod === "Gisozi Yard Pickup"
        ) {
          setFulfillmentMethod(parsed.fulfillmentMethod);
        }
        if (typeof parsed.deliveryZone === "string") {
          setDeliveryZone(parsed.deliveryZone);
        }
        if (
          typeof parsed.truckAccess === "string" &&
          TRUCK_ACCESS_OPTIONS.includes(parsed.truckAccess)
        ) {
          setTruckAccess(parsed.truckAccess);
        }
        if (typeof parsed.projectType === "string" && PROJECT_TYPES.includes(parsed.projectType)) {
          setProjectType(parsed.projectType);
        }
        if (
          typeof parsed.paymentPreference === "string" &&
          PAYMENT_PREFERENCES.includes(parsed.paymentPreference)
        ) {
          setPaymentPreference(parsed.paymentPreference);
        }
        if (typeof parsed.neededByDate === "string") setNeededByDate(parsed.neededByDate);
        if (typeof parsed.notes === "string") setNotes(parsed.notes);
        if (Array.isArray(parsed.customItems)) {
          const validCustom = parsed.customItems.filter(
            (entry): entry is CustomBoqLine =>
              typeof entry === "object" &&
              entry !== null &&
              typeof (entry as CustomBoqLine).id === "string" &&
              typeof (entry as CustomBoqLine).description === "string" &&
              typeof (entry as CustomBoqLine).quantity === "string",
          );
          setCustomItems(validCustom);
        }
      }
    } catch {
      // Ignore storage errors
    } finally {
      setDraftHydrated(true);
    }

    const searchParams = new URLSearchParams(window.location.search);
    const rawCalc = searchParams.get("calc");
    const rawBoq = searchParams.get("boq");
    const calc = rawCalc ? rawCalc.trim().slice(0, 500) : "";

    if (calc) {
      setNotes((prev) => {
        if (prev.includes(calc)) return prev;
        return prev ? `${prev}\n${calc}` : calc;
      });
      setCalcBanner(calc);
    }

    if (rawBoq) {
      const incomingLines = rawBoq
        .split(";;")
        .slice(0, 5)
        .map((chunk) => {
          const [descPart, qtyPart] = chunk.split("|");
          return {
            description: (descPart ?? "").trim().slice(0, 200),
            quantity: (qtyPart ?? "1").trim().slice(0, 40) || "1",
          };
        })
        .filter((line) => line.description.length > 0);

      if (incomingLines.length > 0) {
        setCustomItems((prev) => {
          const existingDescs = new Set(prev.map((item) => item.description.toLowerCase()));
          const additions: CustomBoqLine[] = incomingLines
            .filter((line) => !existingDescs.has(line.description.toLowerCase()))
            .map((line, idx) => ({
              id: `calc-${Date.now()}-${idx}`,
              description: line.description,
              quantity: line.quantity,
            }));
          return additions.length > 0 ? [...prev, ...additions] : prev;
        });
      }
    }

    if (rawCalc || rawBoq) {
      try {
        window.history.replaceState(null, "", "/quote");
      } catch {
        // Ignore history API restrictions
      }
    }
  }, []);

  // Auto-save draft to sessionStorage
  useEffect(() => {
    if (!draftHydrated || confirmation) return;
    try {
      window.sessionStorage.setItem(
        DRAFT_STORAGE_KEY,
        JSON.stringify({
          fullName,
          companyName,
          tinNumber,
          phone,
          email,
          fulfillmentMethod,
          deliveryZone,
          truckAccess,
          projectType,
          paymentPreference,
          neededByDate,
          notes,
          customItems,
        }),
      );
    } catch {
      // Ignore quota / privacy mode errors
    }
  }, [
    draftHydrated,
    confirmation,
    fullName,
    companyName,
    tinNumber,
    phone,
    email,
    fulfillmentMethod,
    deliveryZone,
    truckAccess,
    projectType,
    paymentPreference,
    neededByDate,
    notes,
    customItems,
  ]);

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

  function handleParseBulkBoq() {
    if (!bulkPasteText.trim()) return;
    const parsed = parseBulkBoqText(bulkPasteText, customItems.length);
    if (parsed.length === 0) return;
    setCustomItems((prev) => [...prev, ...parsed].slice(0, 50));
    setBulkPasteText("");
    setCustomMode("single");
  }

  function handleRemoveCustomItem(id: string) {
    setCustomItems((prev) => prev.filter((item) => item.id !== id));
  }

  function ingestFiles(incoming: File[]) {
    if (incoming.length === 0) return;
    const existingNames = new Set(attachments.map((file) => file.name));
    const uniqueIncoming = incoming.filter((file) => !existingNames.has(file.name));
    const combined = [...attachments, ...uniqueIncoming];
    const totalBytes = combined.reduce((sum, file) => sum + file.size, 0);

    if (combined.length > MAX_ATTACHMENT_COUNT || totalBytes > MAX_ATTACHMENT_BYTES) {
      setFileError("Attach up to 5 files, 4 MB total (larger files can be sent via WhatsApp).");
      return;
    }

    setFileError(null);
    setAttachments(combined);
  }

  function handleFilesChange(event: React.ChangeEvent<HTMLInputElement>) {
    const chosen = Array.from(event.target.files ?? []);
    event.target.value = "";
    ingestFiles(chosen);
  }

  function handleRemoveAttachment(fileName: string) {
    setFileError(null);
    setAttachments((prev) => prev.filter((file) => file.name !== fileName));
  }

  function handleDirectQtyInput(productId: string, rawValue: string) {
    const parsed = Number.parseInt(rawValue, 10);
    if (Number.isNaN(parsed)) return;
    updateQuantity(productId, Math.max(1, Math.min(parsed, 99_999)));
  }

  function handleExportDraftCsv() {
    const today = new Date().toISOString().slice(0, 10);
    downloadBoqCsv(
      `Isange-Hardware-BOQ-Draft-${today}.csv`,
      resolvedItems.map((item) => ({
        sku: item.product.sku,
        name: item.product.name,
        unit: item.product.unit,
        quantity: item.quantity,
        bulkEligible: item.bulkApplied,
      })),
      customItems,
    );
  }

  function handleResetDraft() {
    setFullName("");
    setCompanyName("");
    setTinNumber("");
    setPhone("");
    setEmail("");
    setFulfillmentMethod("Site Delivery");
    setDeliveryZone("");
    setTruckAccess(TRUCK_ACCESS_OPTIONS[0]);
    setProjectType(PROJECT_TYPES[0]);
    setPaymentPreference(PAYMENT_PREFERENCES[0]);
    setNeededByDate("");
    setNotes("");
    setCustomItems([]);
    setAttachments([]);
    setErrorMessage(null);
    setFileError(null);
    try {
      window.sessionStorage.removeItem(DRAFT_STORAGE_KEY);
    } catch {
      // Ignore
    }
  }

  function buildFullWhatsAppSummary() {
    const contactLines = [
      fullName.trim() ? `Name: ${fullName.trim()}` : null,
      companyName.trim() ? `Company: ${companyName.trim()}` : null,
      tinNumber.trim() ? `RRA TIN: ${tinNumber.trim()}` : null,
      phone.trim() ? `Phone: ${phone.trim()}` : null,
      `Fulfillment: ${fulfillmentMethod}${effectiveDeliveryLocation ? ` — ${effectiveDeliveryLocation}` : ""}`,
      fulfillmentMethod === "Site Delivery" ? `Vehicle / Access: ${truckAccess}` : null,
      `Project: ${projectType}`,
      `Payment: ${paymentPreference}`,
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

    const sections = [
      "Hello Isange Hardware (Gisozi), please prepare an official itemised RWF proforma quote:",
      contactLines.join("\n"),
    ];
    if (catalogLines.length > 0 || customLines.length > 0) {
      sections.push(["Material Schedule:", ...catalogLines, ...customLines].join("\n"));
    }
    if (notes.trim()) {
      sections.push(`BOQ / Notes: ${notes.trim()}`);
    }
    if (attachments.length > 0) {
      sections.push(`Attached BOQ files: ${attachments.map((file) => file.name).join(", ")}`);
    }
    return sections.join("\n\n");
  }

  function showValidationError(message: string) {
    setErrorMessage(message);
    window.requestAnimationFrame(() => {
      errorAlertRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);

    if (!fullName.trim() || !phone.trim()) {
      showValidationError("Please enter your full name and phone / WhatsApp number.");
      return;
    }

    if (fulfillmentMethod === "Site Delivery" && !effectiveDeliveryLocation) {
      showValidationError("Please enter your delivery site, sector, or district.");
      return;
    }

    if (
      resolvedItems.length === 0 &&
      customItems.length === 0 &&
      !notes.trim() &&
      attachments.length === 0
    ) {
      showValidationError(
        "Add at least one catalog item, a custom BOQ line, an attached file, or enter material notes before submitting.",
      );
      return;
    }

    const requestPayload = {
      fullName: fullName.trim(),
      companyName: companyName.trim(),
      tinNumber: tinNumber.trim(),
      phone: phone.trim(),
      email: email.trim(),
      fulfillmentMethod,
      deliveryLocation: effectiveDeliveryLocation,
      truckAccess: fulfillmentMethod === "Site Delivery" ? truckAccess : "",
      projectType,
      paymentPreference,
      neededByDate,
      notes: notes.trim(),
      website: websiteTrap,
      items: resolvedItems.map((item) => ({
        productId: item.product.id,
        quantity: item.quantity,
      })),
      customItems: customItems.map(({ description, quantity }) => ({
        description,
        quantity,
      })),
    };

    setIsSubmitting(true);
    try {
      let response: Response;
      if (attachments.length > 0) {
        const formData = new FormData();
        formData.append("payload", JSON.stringify(requestPayload));
        for (const file of attachments) {
          formData.append("files", file, file.name);
        }
        response = await fetch("/api/quotes", {
          method: "POST",
          body: formData,
        });
      } else {
        response = await fetch("/api/quotes", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(requestPayload),
        });
      }

      const data = (await response.json()) as Quote & { error?: string };
      if (!response.ok) {
        showValidationError(data.error ?? "Unable to submit quote request. Please try again.");
        return;
      }

      setConfirmation(data);
      clearCart();
      setCustomItems([]);
      try {
        window.sessionStorage.removeItem(DRAFT_STORAGE_KEY);
      } catch {
        // Ignore
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      showValidationError("Network error while submitting quote request. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (confirmation) {
    return (
      <QuoteProformaDocument
        confirmation={confirmation}
        attachments={attachments}
        onStartNew={() => {
          setConfirmation(null);
          setAttachments([]);
        }}
      />
    );
  }

  const bulkEligibleCount = resolvedItems.filter((item) => item.bulkApplied).length;
  const totalAttachmentBytes = attachments.reduce((sum, file) => sum + file.size, 0);
  const hasMaterials =
    resolvedItems.length > 0 ||
    customItems.length > 0 ||
    notes.trim().length > 0 ||
    attachments.length > 0;
  const hasContact = fullName.trim().length > 0 && phone.trim().length > 0;
  const hasLocation =
    fulfillmentMethod === "Gisozi Yard Pickup" || effectiveDeliveryLocation.length > 0;
  const isReadyToSubmit = hasMaterials && hasContact && hasLocation;
  const totalScheduleLines = resolvedItems.length + customItems.length;
  const optionalSummaryParts = [
    companyName.trim() || null,
    tinNumber.trim() ? `TIN ${tinNumber.trim()}` : null,
    fulfillmentMethod === "Site Delivery" ? truckAccess.split(" (")[0] : null,
    neededByDate || null,
  ].filter(Boolean);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {calcBanner ? (
        <div
          role="status"
          className="mb-5 flex items-start justify-between gap-3 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-950"
        >
          <div className="flex items-start gap-2.5">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
            <div>
              <p className="font-display font-bold text-emerald-950">
                Calculator estimate loaded into your quote
              </p>
              <p className="mt-0.5 text-xs text-emerald-800">{calcBanner}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setCalcBanner(null)}
            aria-label="Dismiss calculator banner"
            className="shrink-0 cursor-pointer rounded p-1 text-emerald-700 transition-colors hover:bg-emerald-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ) : null}

      {/* Interactive 3-Step Commercial Progress Strip */}
      <nav
        aria-label="Quote builder steps"
        className="mb-6 grid grid-cols-2 divide-x divide-y divide-line overflow-hidden rounded-lg border border-line bg-white shadow-[0_1px_2px_rgb(0_21_61/0.04)] sm:grid-cols-4 sm:divide-y-0"
      >
        <a href="#step-01" className="group block px-4 py-3 transition-colors hover:bg-paper">
          <div className="flex items-center justify-between gap-2">
            <p className="font-mono text-[10px] uppercase tracking-wider text-muted group-hover:text-ink">
              01 · Materials
            </p>
            {resolvedItems.length > 0 ? (
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-700 text-white">
                <Check className="h-2.5 w-2.5" />
              </span>
            ) : null}
          </div>
          <p className="mt-0.5 font-display text-sm font-bold text-ink">
            {resolvedItems.length} {resolvedItems.length === 1 ? "line" : "lines"} · {totalUnits}{" "}
            {totalUnits === 1 ? "unit" : "units"}
          </p>
        </a>
        <a href="#step-02" className="group block px-4 py-3 transition-colors hover:bg-paper">
          <div className="flex items-center justify-between gap-2">
            <p className="font-mono text-[10px] uppercase tracking-wider text-muted group-hover:text-ink">
              02 · BOQ &amp; Files
            </p>
            {customItems.length > 0 || attachments.length > 0 ? (
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-700 text-white">
                <Check className="h-2.5 w-2.5" />
              </span>
            ) : null}
          </div>
          <p className="mt-0.5 font-display text-sm font-bold text-ink">
            {customItems.length} lines · {attachments.length}{" "}
            {attachments.length === 1 ? "file" : "files"}
          </p>
        </a>
        <a href="#step-03" className="group block px-4 py-3 transition-colors hover:bg-paper">
          <div className="flex items-center justify-between gap-2">
            <p className="font-mono text-[10px] uppercase tracking-wider text-muted group-hover:text-ink">
              03 · Delivery &amp; Contact
            </p>
            {hasContact && hasLocation ? (
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-700 text-white">
                <Check className="h-2.5 w-2.5" />
              </span>
            ) : null}
          </div>
          <p className="mt-0.5 truncate font-display text-sm font-bold text-ink">
            {fulfillmentMethod}
          </p>
        </a>
        <div className="px-4 py-3">
          <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
            Desk Turnaround
          </p>
          <p
            className={`mt-0.5 font-display text-sm font-bold ${
              isReadyToSubmit ? "text-emerald-700" : "text-ink"
            }`}
          >
            {isReadyToSubmit ? "Ready · < 2 Hrs Quote" : "< 2 Business Hours"}
          </p>
        </div>
      </nav>

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        {/* LEFT MAIN WORKSPACE (8 Cols) */}
        <div className="space-y-6 lg:col-span-8">
          {/* STEP 01: Material Schedule (Catalog Lines + Inline Quick-Add) */}
          <section id="step-01" className="card scroll-mt-24 overflow-hidden shadow-subtle">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4 sm:px-6">
              <div className="flex items-center gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded bg-ink font-mono text-xs font-bold text-white">
                  01
                </span>
                <div>
                  <h2 className="font-display text-lg font-bold text-ink">
                    Material Schedule (Catalog Items)
                  </h2>
                  <p className="text-xs text-muted">
                    Search &amp; add stocked hardware below or adjust quantities directly.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {resolvedItems.length > 0 ? (
                  confirmClearList ? (
                    <span className="inline-flex items-center gap-1.5 text-xs">
                      <button
                        type="button"
                        onClick={() => {
                          clearCart();
                          setConfirmClearList(false);
                        }}
                        className="cursor-pointer rounded bg-red-600 px-2 py-0.5 font-semibold text-white transition-colors hover:bg-red-700"
                      >
                        Confirm clear
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmClearList(false)}
                        className="cursor-pointer rounded px-1.5 py-0.5 font-medium text-muted hover:text-ink"
                      >
                        Cancel
                      </button>
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmClearList(true)}
                      className="cursor-pointer text-xs font-medium text-muted transition-colors hover:text-red-600"
                    >
                      Clear list
                    </button>
                  )
                ) : null}
                <Link href="/catalog" className="chip transition-colors hover:border-ink">
                  Browse Full Catalog →
                </Link>
              </div>
            </div>

            <div className="space-y-4 p-5 sm:p-6">
              <QuoteCatalogPicker />

              {!isHydrated ? (
                <div className="space-y-3 rounded-md border border-line bg-white p-4">
                  {Array.from({ length: 2 }).map((_, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <Skeleton className="h-12 w-12 shrink-0 rounded" />
                      <div className="flex-1 space-y-2">
                        <Skeleton className="h-4 w-2/3" />
                        <Skeleton className="h-3 w-1/3" />
                      </div>
                      <Skeleton className="h-9 w-28" />
                    </div>
                  ))}
                </div>
              ) : resolvedItems.length === 0 ? (
                <div className="rounded-md border border-dashed border-line-strong bg-paper px-4 py-7 text-center">
                  <ClipboardList className="mx-auto h-6 w-6 text-muted" />
                  <p className="mt-2 text-sm font-semibold text-ink">
                    No catalog products added yet
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    Use the quick-add search above, pick a starter item, or enter custom BOQ lines
                    in Step 02.
                  </p>
                </div>
              ) : (
                <div className="overflow-hidden rounded-md border border-line">
                  <div className="hidden grid-cols-12 gap-3 border-b border-line bg-paper px-4 py-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-muted sm:grid">
                    <span className="col-span-6">Product / SKU</span>
                    <span className="col-span-3 text-center">Quantity</span>
                    <span className="col-span-3 text-right">Volume Tier</span>
                  </div>

                  <ul className="divide-y divide-line bg-white">
                    {resolvedItems.map((item) => {
                      const hasBulkTier =
                        item.product.bulkDiscountPercent > 0 && item.product.bulkMinQty > 1;
                      const remainingForBulk = Math.max(
                        0,
                        item.product.bulkMinQty - item.quantity,
                      );

                      return (
                        <li
                          key={item.product.id}
                          className="grid grid-cols-1 items-center gap-3 px-4 py-3.5 sm:grid-cols-12"
                        >
                          {/* Product Info */}
                          <div className="flex min-w-0 items-center gap-3 sm:col-span-6">
                            <Link
                              href={`/product/${item.product.slug}`}
                              className="relative h-12 w-12 shrink-0 overflow-hidden rounded border border-line bg-concrete"
                            >
                              <SmartImage
                                src={item.product.image}
                                alt={item.product.name}
                                fill
                                eager
                                sizes="48px"
                                className="object-cover"
                              />
                            </Link>
                            <div className="min-w-0 flex-1">
                              <Link
                                href={`/product/${item.product.slug}`}
                                className="line-clamp-3 font-display text-sm font-bold leading-snug text-ink hover:text-brand sm:line-clamp-2"
                                title={item.product.name}
                              >
                                {item.product.name}
                              </Link>
                              <p className="mt-0.5 font-mono text-[11px] text-muted">
                                {item.product.sku} · per {item.product.unit}
                              </p>
                            </div>
                          </div>

                          {/* Quantity Input + Stepper */}
                          <div className="flex items-center justify-between gap-2 sm:col-span-3 sm:justify-center">
                            <div className="inline-flex h-9 items-center overflow-hidden rounded border border-line-strong bg-white">
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                                aria-label={`Decrease ${item.product.name} quantity`}
                                className="flex h-full w-8 cursor-pointer items-center justify-center text-ink transition-colors hover:bg-concrete"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <input
                                type="number"
                                min={1}
                                max={99999}
                                value={item.quantity}
                                onChange={(e) =>
                                  handleDirectQtyInput(item.product.id, e.target.value)
                                }
                                aria-label={`Quantity for ${item.product.name}`}
                                className="no-spinner h-full w-14 border-x border-line bg-white text-center font-mono text-xs font-bold tabular-nums text-ink focus:outline-none"
                              />
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                aria-label={`Increase ${item.product.name} quantity`}
                                className="flex h-full w-8 cursor-pointer items-center justify-center text-ink transition-colors hover:bg-concrete"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => removeItem(item.product.id)}
                              aria-label={`Remove ${item.product.name}`}
                              className="cursor-pointer rounded p-1.5 text-muted transition-colors hover:bg-red-50 hover:text-red-600 sm:hidden"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>

                          {/* Bulk Rate Tier + Desktop Remove */}
                          <div className="flex items-center justify-between gap-2 sm:col-span-3 sm:justify-end">
                            <div className="text-left sm:text-right">
                              {hasBulkTier ? (
                                item.bulkApplied ? (
                                  <span className="inline-flex items-center gap-1 rounded bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-800 ring-1 ring-emerald-200">
                                    <Tag className="h-3 w-3" />
                                    Bulk Rate Eligible
                                  </span>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateQuantity(item.product.id, item.product.bulkMinQty)
                                    }
                                    className="cursor-pointer text-[11px] font-medium text-muted underline decoration-line-strong underline-offset-2 transition-colors hover:text-brand hover:decoration-brand"
                                  >
                                    +{remainingForBulk} for bulk rate
                                  </button>
                                )
                              ) : (
                                <span className="font-mono text-[11px] text-muted">
                                  {item.quantity} × {item.product.unit}
                                </span>
                              )}
                            </div>

                            <button
                              type="button"
                              onClick={() => removeItem(item.product.id)}
                              aria-label={`Remove ${item.product.name}`}
                              className="hidden cursor-pointer rounded p-1.5 text-muted transition-colors hover:bg-red-50 hover:text-red-600 sm:inline-flex"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </div>
          </section>

          {/* STEP 02: Unlisted BOQ Lines, Bulk Paste & File Attachments */}
          <section id="step-02" className="card scroll-mt-24 overflow-hidden shadow-subtle">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4 sm:px-6">
              <div className="flex items-center gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded bg-ink font-mono text-xs font-bold text-white">
                  02
                </span>
                <div>
                  <h2 className="font-display text-lg font-bold text-ink">
                    Unlisted BOQ Materials &amp; File Attachments
                  </h2>
                  <p className="text-xs text-muted">
                    Add custom sizes, paste a multi-line BOQ list, or attach drawings/spreadsheets.
                  </p>
                </div>
              </div>

              <div className="inline-flex rounded-md border border-line bg-paper p-0.5 text-xs">
                <button
                  type="button"
                  onClick={() => setCustomMode("single")}
                  aria-pressed={customMode === "single"}
                  className={`cursor-pointer rounded px-2.5 py-1 font-semibold transition-colors ${
                    customMode === "single" ? "bg-ink text-white" : "text-muted hover:text-ink"
                  }`}
                >
                  Single Line
                </button>
                <button
                  type="button"
                  onClick={() => setCustomMode("bulk")}
                  aria-pressed={customMode === "bulk"}
                  className={`inline-flex cursor-pointer items-center gap-1 rounded px-2.5 py-1 font-semibold transition-colors ${
                    customMode === "bulk" ? "bg-ink text-white" : "text-muted hover:text-ink"
                  }`}
                >
                  <FileSpreadsheet className="h-3.5 w-3.5" />
                  Paste BOQ List
                </button>
              </div>
            </div>

            <div className="space-y-4 p-5 sm:p-6">
              {customMode === "single" ? (
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-12">
                  <input
                    type="text"
                    value={customDescription}
                    onChange={(e) => setCustomDescription(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleAddCustomItem();
                      }
                    }}
                    placeholder="e.g. Binding wire 25kg roll, Y16 deformed bar 12m, or 3-phase breaker"
                    aria-label="Custom material description"
                    className="input sm:col-span-7"
                  />
                  <input
                    type="text"
                    value={customQuantity}
                    onChange={(e) => setCustomQuantity(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleAddCustomItem();
                      }
                    }}
                    placeholder="Qty (e.g. 20 rolls)"
                    aria-label="Custom material quantity"
                    className="input sm:col-span-3"
                  />
                  <button
                    type="button"
                    onClick={handleAddCustomItem}
                    className="btn btn-dark h-11 sm:col-span-2"
                  >
                    <Plus className="h-4 w-4" />
                    Add
                  </button>
                </div>
              ) : (
                <div className="space-y-2.5 rounded-md border border-line bg-paper p-3.5">
                  <label htmlFor="bulk-boq-paste" className="label">
                    Paste lines from WhatsApp, Excel, or Word (one item per line)
                  </label>
                  <textarea
                    id="bulk-boq-paste"
                    rows={4}
                    value={bulkPasteText}
                    onChange={(e) => setBulkPasteText(e.target.value)}
                    placeholder={"200 bags CIMERWA 42.5N\n50 pcs Y16 rebar 12m\nBinding wire 25kg - 10 rolls"}
                    className="input font-mono text-xs"
                  />
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs text-muted">
                      Quantities and item descriptions are split automatically.
                    </span>
                    <button
                      type="button"
                      onClick={handleParseBulkBoq}
                      disabled={!bulkPasteText.trim()}
                      className="btn btn-dark btn-sm"
                    >
                      Import Lines
                    </button>
                  </div>
                </div>
              )}

              {customItems.length > 0 ? (
                <ul className="divide-y divide-line overflow-hidden rounded-md border border-line bg-white">
                  {customItems.map((item, idx) => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-sm text-ink"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span className="font-mono text-[11px] text-muted">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="line-clamp-2 break-words font-medium">{item.description}</span>
                      </div>
                      <div className="flex shrink-0 items-center gap-2.5">
                        <span className="rounded bg-paper px-2 py-0.5 font-mono text-xs font-semibold text-ink ring-1 ring-line">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleRemoveCustomItem(item.id)}
                          aria-label="Remove custom BOQ item"
                          className="cursor-pointer rounded p-1 text-muted transition-colors hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : null}

              {/* Drag & Drop BOQ Attachment Zone */}
              <div className="border-t border-line pt-4">
                <input
                  id="boq-files"
                  type="file"
                  multiple
                  accept=".pdf,.doc,.docx,.xls,.xlsx,.csv,.jpg,.jpeg,.png,.webp"
                  onChange={handleFilesChange}
                  className="peer sr-only"
                />
                <label
                  htmlFor="boq-files"
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDraggingFiles(true);
                  }}
                  onDragLeave={() => setIsDraggingFiles(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setIsDraggingFiles(false);
                    ingestFiles(Array.from(e.dataTransfer.files ?? []));
                  }}
                  className={`flex w-full cursor-pointer flex-col items-center justify-center gap-1.5 rounded-md border border-dashed px-4 py-5 text-center transition-colors peer-focus-visible:border-ink peer-focus-visible:ring-2 peer-focus-visible:ring-ink/15 ${
                    isDraggingFiles
                      ? "border-brand bg-brand/5"
                      : "border-line-strong bg-paper hover:border-ink hover:bg-concrete/70"
                  }`}
                >
                  <Upload className="h-5 w-5 text-brand" />
                  <span className="font-display text-sm font-semibold text-ink">
                    Drop BOQ spreadsheets, architectural drawings, or photos here
                  </span>
                  <span className="text-xs text-muted">
                    PDF, Excel, Word, CSV, JPG, PNG · Up to 5 files (4 MB total) · Emailed directly
                    with your quote
                  </span>
                </label>

                {fileError ? (
                  <p role="alert" className="mt-2 text-xs font-semibold text-red-600">
                    {fileError}
                  </p>
                ) : null}

                {attachments.length > 0 ? (
                  <div className="mt-3 space-y-2">
                    <div className="flex items-center justify-between text-[11px] font-mono text-muted">
                      <span>
                        {attachments.length} / {MAX_ATTACHMENT_COUNT} files attached
                      </span>
                      <span>
                        {(totalAttachmentBytes / (1024 * 1024)).toFixed(2)} / 4.00 MB
                      </span>
                    </div>
                    <ul className="divide-y divide-line overflow-hidden rounded-md border border-line bg-white">
                      {attachments.map((file) => (
                        <li
                          key={file.name}
                          className="flex items-center justify-between gap-2 px-3.5 py-2 text-xs text-ink"
                        >
                          <span className="inline-flex min-w-0 items-center gap-2 font-medium">
                            <Paperclip className="h-3.5 w-3.5 shrink-0 text-muted" />
                            <span className="truncate">{file.name}</span>
                          </span>
                          <div className="flex shrink-0 items-center gap-2.5">
                            <span className="font-mono text-muted">
                              {Math.max(1, Math.round(file.size / 1024))} KB
                            </span>
                            <button
                              type="button"
                              onClick={() => handleRemoveAttachment(file.name)}
                              aria-label="Remove attached file"
                              className="cursor-pointer rounded p-1 text-muted transition-colors hover:bg-red-50 hover:text-red-600"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            </div>
          </section>

          {/* STEP 03: Client, RRA EBM & Site Logistics Form */}
          <form
            id="isange-quote-form"
            onSubmit={handleSubmit}
            className="card scroll-mt-24 overflow-hidden shadow-subtle"
          >
            <div id="step-03" className="flex items-center gap-3 border-b border-line px-5 py-4 sm:px-6">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded bg-ink font-mono text-xs font-bold text-white">
                03
              </span>
              <div>
                <h2 className="font-display text-lg font-bold text-ink">
                  Delivery &amp; Contact Details
                </h2>
                <p className="text-xs text-muted">
                  Enter where to send your RWF proforma and where to deliver or load your order.
                </p>
              </div>
            </div>

            <div className="space-y-6 p-5 sm:p-6">
              {/* Hidden anti-bot honeypot field */}
              <input
                type="text"
                name="website"
                value={websiteTrap}
                onChange={(e) => setWebsiteTrap(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />

              {errorMessage ? (
                <div
                  ref={errorAlertRef}
                  role="alert"
                  className="flex items-start gap-2.5 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                  <span>{errorMessage}</span>
                </div>
              ) : null}

              {/* Fulfillment Mode Toggle */}
              <div>
                <span className="label">Fulfillment Method *</span>
                <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setFulfillmentMethod("Site Delivery")}
                    aria-pressed={fulfillmentMethod === "Site Delivery"}
                    className={`flex cursor-pointer items-center gap-3 rounded-md border p-3.5 text-left transition-colors ${
                      fulfillmentMethod === "Site Delivery"
                        ? "border-ink bg-ink text-white"
                        : "border-line bg-paper text-ink hover:border-ink/50"
                    }`}
                  >
                    <Truck
                      className={`h-5 w-5 shrink-0 ${
                        fulfillmentMethod === "Site Delivery" ? "text-brand-bright" : "text-muted"
                      }`}
                    />
                    <div>
                      <p className="font-display text-sm font-bold">Site Delivery</p>
                      <p
                        className={`text-xs ${
                          fulfillmentMethod === "Site Delivery" ? "text-white/75" : "text-muted"
                        }`}
                      >
                        Same-day Kigali or next-day upcountry truck
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFulfillmentMethod("Gisozi Yard Pickup")}
                    aria-pressed={fulfillmentMethod === "Gisozi Yard Pickup"}
                    className={`flex cursor-pointer items-center gap-3 rounded-md border p-3.5 text-left transition-colors ${
                      fulfillmentMethod === "Gisozi Yard Pickup"
                        ? "border-ink bg-ink text-white"
                        : "border-line bg-paper text-ink hover:border-ink/50"
                    }`}
                  >
                    <Warehouse
                      className={`h-5 w-5 shrink-0 ${
                        fulfillmentMethod === "Gisozi Yard Pickup"
                          ? "text-brand-bright"
                          : "text-muted"
                      }`}
                    />
                    <div>
                      <p className="font-display text-sm font-bold">Gisozi Yard Pickup</p>
                      <p
                        className={`text-xs ${
                          fulfillmentMethod === "Gisozi Yard Pickup"
                            ? "text-white/75"
                            : "text-muted"
                        }`}
                      >
                        Load directly at KG 14 Ave (Near ULK)
                      </p>
                    </div>
                  </button>
                </div>
              </div>

              {/* Essential Contact & Delivery Details */}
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
                    placeholder="+250 7XX XXX XXX"
                    className="input mt-1.5 font-mono"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="email" className="label">
                    Email for PDF Proforma <span className="font-normal text-muted">(Optional)</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.rw"
                    className="input mt-1.5"
                  />
                </div>

                {fulfillmentMethod === "Site Delivery" ? (
                  <div className="sm:col-span-2">
                    <label htmlFor="deliveryLocation" className="label">
                      Delivery Site / Location *
                    </label>
                    <div className="relative mt-1.5">
                      <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                      <input
                        id="deliveryLocation"
                        name="deliveryLocation"
                        type="text"
                        required
                        maxLength={120}
                        value={deliveryZone}
                        onChange={(e) => setDeliveryZone(e.target.value)}
                        placeholder="Enter exact sector, street, landmark, or district (e.g. Kibagabaga KG 312 St, Nyamata…)"
                        className="input pl-9"
                      />
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {DELIVERY_SUGGESTIONS.map((place) => {
                        const selected = deliveryZone.trim().toLowerCase() === place.toLowerCase();
                        return (
                          <button
                            key={place}
                            type="button"
                            onClick={() => setDeliveryZone(place)}
                            className={`cursor-pointer rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition-colors ${
                              selected
                                ? "border-ink bg-ink text-white"
                                : "border-line bg-paper text-muted hover:border-ink hover:text-ink"
                            }`}
                          >
                            {place}
                          </button>
                        );
                      })}
                    </div>
                    <p className="mt-2 text-[11px] text-muted">
                      Same-day dispatch across Kigali (1–4 hrs) · Next-day 5-ton+ truck upcountry.
                    </p>
                  </div>
                ) : (
                  <div className="flex items-start gap-2.5 rounded-md border border-line bg-paper px-3.5 py-3 text-xs text-ink sm:col-span-2">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                    <div>
                      <p className="font-semibold">Direct Yard Loading — {SITE_CONFIG.landmark}</p>
                      <p className="mt-0.5 text-muted">{SITE_CONFIG.hoursWeekday}</p>
                    </div>
                  </div>
                )}

                <div className="sm:col-span-2">
                  <label htmlFor="notes" className="label">
                    BOQ Notes, Brand Preferences, or Offloading Instructions
                  </label>
                  <textarea
                    id="notes"
                    name="notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Preferred cement/rebar brands, phased delivery schedule, gate width, or tender notes..."
                    className="input mt-1.5"
                  />
                </div>
              </div>

              {/* Optional Business / EBM VAT & Site Logistics Accordion */}
              <div className="overflow-hidden rounded-lg border border-line bg-paper">
                <button
                  type="button"
                  onClick={() => setShowAdvancedDetails((prev) => !prev)}
                  aria-expanded={showAdvancedDetails}
                  className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-concrete/60"
                >
                  <div className="min-w-0">
                    <p className="font-display text-sm font-bold text-ink">
                      Business / EBM VAT Invoice &amp; Delivery Logistics{" "}
                      <span className="font-sans text-xs font-normal text-muted">(Optional)</span>
                    </p>
                    <p className="mt-0.5 truncate text-xs text-muted">
                      {optionalSummaryParts.length > 0
                        ? optionalSummaryParts.join(" · ")
                        : "Add company name, RRA TIN, vehicle access, target date & payment method"}
                    </p>
                  </div>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-muted transition-transform duration-200 ${
                      showAdvancedDetails ? "rotate-180 text-ink" : ""
                    }`}
                  />
                </button>

                {showAdvancedDetails ? (
                  <div className="grid grid-cols-1 gap-4 border-t border-line bg-white p-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="companyName" className="label">
                        Company / Contractor / Site Name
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
                      <label htmlFor="tinNumber" className="label">
                        RRA TIN Number (for EBM VAT Invoice)
                      </label>
                      <input
                        id="tinNumber"
                        name="tinNumber"
                        type="text"
                        inputMode="numeric"
                        value={tinNumber}
                        onChange={(e) => setTinNumber(e.target.value)}
                        placeholder="e.g. 102345678"
                        className="input mt-1.5 font-mono"
                      />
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

                    {fulfillmentMethod === "Site Delivery" ? (
                      <div>
                        <label htmlFor="truckAccess" className="label">
                          Vehicle / Site Access
                        </label>
                        <select
                          id="truckAccess"
                          name="truckAccess"
                          value={truckAccess}
                          onChange={(e) => setTruckAccess(e.target.value)}
                          className="input mt-1.5"
                        >
                          {TRUCK_ACCESS_OPTIONS.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>
                    ) : null}

                    <div className="min-w-0">
                      <label htmlFor="neededByDate" className="label">
                        Target Site Delivery / Pickup Date
                      </label>
                      <input
                        id="neededByDate"
                        name="neededByDate"
                        type="date"
                        value={neededByDate}
                        onChange={(e) => setNeededByDate(e.target.value)}
                        className="input mt-1.5 block w-full min-w-0 max-w-full appearance-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="paymentPreference" className="label">
                        Preferred Payment Method
                      </label>
                      <select
                        id="paymentPreference"
                        name="paymentPreference"
                        value={paymentPreference}
                        onChange={(e) => setPaymentPreference(e.target.value)}
                        className="input mt-1.5"
                      >
                        {PAYMENT_PREFERENCES.map((method) => (
                          <option key={method} value={method}>
                            {method}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                ) : null}
              </div>

              {/* Mobile / Tablet Inline Submit Row */}
              <div className="flex flex-col gap-2.5 border-t border-line pt-5 sm:flex-row lg:hidden">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn-primary btn-lg flex-1"
                >
                  {isSubmitting ? (
                    <Spinner size="sm" label="Submitting quote request" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                  {isSubmitting ? "Submitting Quote Request..." : "Generate Official Quote Request"}
                </button>
                <a
                  href={buildWhatsAppUrl(buildFullWhatsAppSummary())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp btn-lg"
                >
                  <MessageCircle className="h-4 w-4" />
                  Send via WhatsApp
                </a>
              </div>
            </div>
          </form>
        </div>

        {/* RIGHT STICKY SUMMARY SIDEBAR (4 Cols) */}
        <aside className="space-y-4 lg:col-span-4 lg:sticky lg:top-24">
          <div className="overflow-hidden rounded-lg border border-line bg-white shadow-subtle">
            <div className="border-b border-line bg-ink px-5 py-4 text-white">
              <p className="eyebrow text-white/60">Proforma Summary</p>
              <h2 className="mt-1 font-display text-lg font-bold text-white">
                Official Quote Request
              </h2>
            </div>

            <div className="space-y-5 p-5">
              {/* Schedule Ledger */}
              <dl className="space-y-2.5 text-sm">
                <div className="flex items-center justify-between">
                  <dt className="text-muted">Catalog lines</dt>
                  <dd className="font-mono font-semibold text-ink">
                    {resolvedItems.length} ({totalUnits} units)
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-muted">Custom BOQ lines</dt>
                  <dd className="font-mono font-semibold text-ink">{customItems.length}</dd>
                </div>
                {bulkEligibleCount > 0 ? (
                  <div className="flex items-center justify-between">
                    <dt className="text-muted">Bulk rate tier</dt>
                    <dd className="font-mono text-xs font-semibold text-emerald-700">
                      {bulkEligibleCount} {bulkEligibleCount === 1 ? "line" : "lines"} qualified
                    </dd>
                  </div>
                ) : null}
                <div className="flex items-center justify-between">
                  <dt className="text-muted">Attached BOQ files</dt>
                  <dd className="font-mono font-semibold text-ink">{attachments.length}</dd>
                </div>
                <div className="border-t border-line pt-2.5">
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-muted">
                    {fulfillmentMethod}
                  </dt>
                  <dd className="mt-0.5 text-xs font-semibold text-ink">
                    {effectiveDeliveryLocation || "Enter delivery site in Step 03"}
                  </dd>
                </div>
              </dl>

              {/* Readiness Checklist */}
              <div className="rounded-md border border-line bg-paper p-3.5">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted">
                  Request Readiness
                </p>
                <ul className="mt-2 space-y-1.5 text-xs">
                  <li className="flex items-center gap-2">
                    <span
                      className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                        hasMaterials ? "bg-emerald-700 text-white" : "border border-line-strong bg-white"
                      }`}
                    >
                      {hasMaterials ? <Check className="h-2.5 w-2.5" /> : null}
                    </span>
                    <span className={hasMaterials ? "font-medium text-ink" : "text-muted"}>
                      Materials, BOQ list, or file added
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span
                      className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                        hasContact ? "bg-emerald-700 text-white" : "border border-line-strong bg-white"
                      }`}
                    >
                      {hasContact ? <Check className="h-2.5 w-2.5" /> : null}
                    </span>
                    <span className={hasContact ? "font-medium text-ink" : "text-muted"}>
                      Contact name &amp; WhatsApp phone
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span
                      className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                        hasLocation
                          ? "bg-emerald-700 text-white"
                          : "border border-line-strong bg-white"
                      }`}
                    >
                      {hasLocation ? <Check className="h-2.5 w-2.5" /> : null}
                    </span>
                    <span className={hasLocation ? "font-medium text-ink" : "text-muted"}>
                      {fulfillmentMethod === "Gisozi Yard Pickup"
                        ? "Gisozi yard pickup selected"
                        : "Delivery site or district entered"}
                    </span>
                  </li>
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2.5">
                <button
                  type="submit"
                  form="isange-quote-form"
                  disabled={isSubmitting}
                  className="btn btn-primary btn-lg w-full"
                >
                  {isSubmitting ? (
                    <Spinner size="sm" label="Generating quote" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                  {isSubmitting ? "Generating Quote..." : "Generate Official Quote"}
                </button>

                <a
                  href={buildWhatsAppUrl(buildFullWhatsAppSummary())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp w-full"
                >
                  <MessageCircle className="h-4 w-4" />
                  Send Schedule on WhatsApp
                </a>

                {totalScheduleLines > 0 ? (
                  <button
                    type="button"
                    onClick={handleExportDraftCsv}
                    className="btn btn-outline btn-sm w-full"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Export Draft BOQ (CSV)
                  </button>
                ) : null}
              </div>

              <div className="flex items-center justify-between border-t border-line pt-3 text-xs text-muted">
                <button
                  type="button"
                  onClick={handleResetDraft}
                  className="inline-flex cursor-pointer items-center gap-1 font-medium text-muted transition-colors hover:text-red-600"
                >
                  <RotateCcw className="h-3 w-3" />
                  Reset form draft
                </button>
                <span className="font-mono text-[11px]">RWF · EBM VAT</span>
              </div>
            </div>
          </div>

          {/* Direct Trade Desk Card */}
          <div className="rounded-lg border border-line bg-white p-4 text-xs text-muted">
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <p className="leading-relaxed">
                <strong className="text-ink">Official RRA EBM Proformas:</strong> Itemised RWF unit
                prices, contractor volume tiers, and VAT totals returned within{" "}
                <strong className="text-ink">2 business hours</strong>.
              </p>
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-line pt-3">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-muted" />
                Gisozi Counter
              </span>
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-1.5 font-mono font-bold text-ink hover:text-brand"
              >
                <Phone className="h-3.5 w-3.5 text-brand" />
                {SITE_CONFIG.phoneDisplay}
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
