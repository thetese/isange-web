import { randomInt } from "node:crypto";
import { calculateLinePricing, PRODUCT_BY_ID } from "@/data/products";

/** Upper bounds that keep the public quote endpoint from accepting abusive payloads. */
export const QUOTE_LIMITS = {
  maxBodyBytes: 64 * 1024,
  maxCatalogLines: 50,
  maxCustomLines: 50,
  maxQuantityPerLine: 100_000,
  fullName: 100,
  companyName: 150,
  tinNumber: 20,
  phone: 30,
  email: 254,
  fulfillmentMethod: 60,
  deliveryLocation: 120,
  truckAccess: 80,
  projectType: 120,
  paymentPreference: 80,
  notes: 5_000,
  customDescription: 200,
  customQuantity: 40,
  maxDaysAhead: 730,
} as const;

export interface QuoteCustomer {
  fullName: string;
  companyName: string;
  tinNumber: string;
  phone: string;
  email: string;
  fulfillmentMethod: string;
  deliveryLocation: string;
  truckAccess: string;
  projectType: string;
  paymentPreference: string;
  neededByDate: string;
  notes: string;
}

export interface ValidatedQuoteRequest {
  customer: QuoteCustomer;
  /** Catalog lines, already merged so each product appears once. */
  items: Array<{ productId: string; quantity: number }>;
  customItems: Array<{ description: string; quantity: string }>;
}

export interface QuoteLine {
  productId: string;
  sku: string;
  name: string;
  unit: string;
  quantity: number;
  unitPriceRwf: number;
  discountPercent: number;
  lineSavingsRwf: number;
  lineTotalRwf: number;
}

export interface Quote {
  quoteReference: string;
  submittedAt: string;
  customer: QuoteCustomer;
  items: QuoteLine[];
  customItems: Array<{ description: string; quantity: string }>;
  totals: {
    subtotalRwf: number;
    totalSavingsRwf: number;
    estimatedTotalRwf: number;
  };
}

export type ParseResult =
  | { ok: true; value: ValidatedQuoteRequest }
  | { ok: false; error: string };

class QuoteValidationError extends Error {}

function invalid(message: string): never {
  throw new QuoteValidationError(message);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readText(
  source: Record<string, unknown>,
  field: string,
  label: string,
  maxLength: number,
): string {
  const value = source[field];
  if (value === undefined || value === null) return "";
  if (typeof value !== "string") invalid(`${label} must be text.`);
  const trimmed = value.trim();
  if (trimmed.length > maxLength) {
    invalid(`${label} must be ${maxLength} characters or fewer.`);
  }
  return trimmed;
}

function validatePhone(phone: string): void {
  const digits = phone.replace(/\D/g, "");
  if (!/^\+?[\d\s().-]+$/.test(phone) || digits.length < 7 || digits.length > 15) {
    invalid("Please enter a valid phone / WhatsApp number (for example +250 788 123 456).");
  }
}

function validateEmail(email: string): void {
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    invalid("Please enter a valid email address or leave it blank.");
  }
}

function validateTinNumber(tinNumber: string): void {
  if (!tinNumber) return;
  const digits = tinNumber.replace(/\D/g, "");
  if (!/^[\d\s-]+$/.test(tinNumber) || digits.length < 6 || digits.length > 15) {
    invalid("Please enter a valid RRA TIN number (6–15 digits) or leave it blank.");
  }
}

const DAY_MS = 86_400_000;

function validateNeededByDate(value: string, now: Date): void {
  if (!value) return;

  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  const badDate = "Target delivery date must be a valid date.";
  if (!match) invalid(badDate);

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    invalid(badDate);
  }

  // Compare against UTC "today" with one day of slack so Kigali (UTC+2) mornings still pass.
  const todayUtc = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  if (date.getTime() < todayUtc - DAY_MS) {
    invalid("Target delivery date cannot be in the past.");
  }
  if (date.getTime() > todayUtc + QUOTE_LIMITS.maxDaysAhead * DAY_MS) {
    invalid("Target delivery date must be within the next 2 years.");
  }
}

function parseCatalogItems(raw: unknown): ValidatedQuoteRequest["items"] {
  if (raw === undefined || raw === null) return [];
  if (!Array.isArray(raw)) invalid("Items must be a list.");
  if (raw.length > QUOTE_LIMITS.maxCatalogLines) {
    invalid(`Please limit a quote to ${QUOTE_LIMITS.maxCatalogLines} catalog items.`);
  }

  const merged = new Map<string, number>();
  raw.forEach((entry: unknown, index: number) => {
    const line = index + 1;
    if (!isRecord(entry) || typeof entry.productId !== "string") {
      invalid(`Catalog item ${line} is invalid.`);
    }
    const { productId, quantity } = entry;
    if (typeof quantity !== "number" || !Number.isInteger(quantity) || quantity < 1) {
      invalid(`Quantity for catalog item ${line} must be a whole number of at least 1.`);
    }
    if (!PRODUCT_BY_ID.has(productId)) {
      invalid(
        `Catalog item ${line} is no longer available. Please remove it from your quote list and try again.`,
      );
    }
    const total = (merged.get(productId) ?? 0) + quantity;
    if (total > QUOTE_LIMITS.maxQuantityPerLine) {
      invalid(
        `Quantity for catalog item ${line} is too large. For orders above ${QUOTE_LIMITS.maxQuantityPerLine.toLocaleString("en-US")} units please contact our sales desk.`,
      );
    }
    merged.set(productId, total);
  });

  return Array.from(merged, ([productId, quantity]) => ({ productId, quantity }));
}

function parseCustomItems(raw: unknown): ValidatedQuoteRequest["customItems"] {
  if (raw === undefined || raw === null) return [];
  if (!Array.isArray(raw)) invalid("Custom BOQ items must be a list.");

  const items: ValidatedQuoteRequest["customItems"] = [];
  for (const entry of raw as unknown[]) {
    // Blank lines are ignored, matching what the quote form already does client-side.
    if (!isRecord(entry) || typeof entry.description !== "string") continue;
    if (entry.description.trim().length === 0) continue;

    const description = readText(entry, "description", "Custom item description", QUOTE_LIMITS.customDescription);
    const rawQuantity = typeof entry.quantity === "number" && Number.isFinite(entry.quantity)
      ? { quantity: String(entry.quantity) }
      : entry;
    const quantity =
      readText(rawQuantity, "quantity", "Custom item quantity", QUOTE_LIMITS.customQuantity) || "1";
    items.push({ description, quantity });
  }

  if (items.length > QUOTE_LIMITS.maxCustomLines) {
    invalid(`Please limit a quote to ${QUOTE_LIMITS.maxCustomLines} custom BOQ items.`);
  }
  return items;
}

/**
 * Validates an untrusted quote request body. Never trusts client-side prices:
 * only product ids and whole-number quantities are accepted for catalog lines.
 */
export function parseQuoteRequest(input: unknown, now: Date = new Date()): ParseResult {
  try {
    if (!isRecord(input)) invalid("Request body must be a JSON object.");

    const customer: QuoteCustomer = {
      fullName: readText(input, "fullName", "Full name", QUOTE_LIMITS.fullName),
      companyName: readText(input, "companyName", "Company name", QUOTE_LIMITS.companyName),
      tinNumber: readText(input, "tinNumber", "TIN number", QUOTE_LIMITS.tinNumber),
      phone: readText(input, "phone", "Phone number", QUOTE_LIMITS.phone),
      email: readText(input, "email", "Email", QUOTE_LIMITS.email),
      fulfillmentMethod: readText(
        input,
        "fulfillmentMethod",
        "Fulfillment method",
        QUOTE_LIMITS.fulfillmentMethod,
      ),
      deliveryLocation: readText(
        input,
        "deliveryLocation",
        "Delivery location",
        QUOTE_LIMITS.deliveryLocation,
      ),
      truckAccess: readText(input, "truckAccess", "Truck access", QUOTE_LIMITS.truckAccess),
      projectType: readText(input, "projectType", "Project type", QUOTE_LIMITS.projectType),
      paymentPreference: readText(
        input,
        "paymentPreference",
        "Payment preference",
        QUOTE_LIMITS.paymentPreference,
      ),
      neededByDate: readText(input, "neededByDate", "Target delivery date", 10),
      notes: readText(input, "notes", "Notes", QUOTE_LIMITS.notes),
    };

    if (!customer.fullName || !customer.phone || !customer.deliveryLocation) {
      invalid("Full name, phone/WhatsApp number, and delivery location are required.");
    }
    validatePhone(customer.phone);
    validateEmail(customer.email);
    validateTinNumber(customer.tinNumber);
    validateNeededByDate(customer.neededByDate, now);

    const items = parseCatalogItems(input.items);
    const customItems = parseCustomItems(input.customItems);

    if (items.length === 0 && customItems.length === 0 && customer.notes.length === 0) {
      invalid("Please include at least one catalog item, custom BOQ line, or material list note.");
    }

    return { ok: true, value: { customer, items, customItems } };
  } catch (error) {
    if (error instanceof QuoteValidationError) {
      return { ok: false, error: error.message };
    }
    throw error;
  }
}

// No 0/O/1/I/L so references are easy to read out over the phone or WhatsApp.
const REFERENCE_ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";

/**
 * ISG-Q-YYYYMMDD-XXXXXX, with a cryptographically random 6-character suffix
 * (about 887 million combinations per day).
 */
export function generateQuoteReference(
  now: Date = new Date(),
  pick: (max: number) => number = randomInt,
): string {
  const y = now.getUTCFullYear();
  const m = String(now.getUTCMonth() + 1).padStart(2, "0");
  const d = String(now.getUTCDate()).padStart(2, "0");
  let suffix = "";
  for (let i = 0; i < 6; i += 1) {
    suffix += REFERENCE_ALPHABET[pick(REFERENCE_ALPHABET.length)];
  }
  return `ISG-Q-${y}${m}${d}-${suffix}`;
}

/** Prices a validated request from the server-side catalog. */
export function buildQuote(
  request: ValidatedQuoteRequest,
  now: Date = new Date(),
  quoteReference: string = generateQuoteReference(now),
): Quote {
  let subtotalRwf = 0;
  let totalSavingsRwf = 0;
  let estimatedTotalRwf = 0;

  const items = request.items.map(({ productId, quantity }): QuoteLine => {
    const product = PRODUCT_BY_ID.get(productId);
    if (!product) {
      throw new Error(`Unknown product id after validation: ${productId}`);
    }
    // quantity is already a validated whole number, so the priced and displayed values always agree.
    const pricing = calculateLinePricing(product, quantity);
    subtotalRwf += pricing.lineSubtotal;
    totalSavingsRwf += pricing.lineSavings;
    estimatedTotalRwf += pricing.lineTotal;

    return {
      productId: product.id,
      sku: product.sku,
      name: product.name,
      unit: product.unit,
      quantity,
      unitPriceRwf: pricing.effectiveUnitPrice,
      discountPercent: pricing.discountPercent,
      lineSavingsRwf: pricing.lineSavings,
      lineTotalRwf: pricing.lineTotal,
    };
  });

  return {
    quoteReference,
    submittedAt: now.toISOString(),
    customer: request.customer,
    items,
    customItems: request.customItems,
    totals: { subtotalRwf, totalSavingsRwf, estimatedTotalRwf },
  };
}
