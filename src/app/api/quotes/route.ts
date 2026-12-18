import { NextResponse } from "next/server";
import { buildQuote, parseQuoteRequest, QUOTE_LIMITS } from "@/lib/quote";
import { deliverQuote, type QuoteAttachment } from "@/lib/quote-delivery";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

export const runtime = "nodejs";

const RATE_LIMIT = { limit: 5, windowMs: 10 * 60 * 1000 };
const MAX_ATTACHMENT_COUNT = 5;
const MAX_ATTACHMENTS_TOTAL_BYTES = 4 * 1024 * 1024; // 4 MB (safely under Vercel 4.5 MB limit)
const MAX_MULTIPART_BODY_BYTES = 4.3 * 1024 * 1024;
const ALLOWED_EXTENSIONS = new Set([
  ".pdf",
  ".xls",
  ".xlsx",
  ".csv",
  ".doc",
  ".docx",
  ".png",
  ".jpg",
  ".jpeg",
  ".webp",
]);

function jsonError(message: string, status: number, headers?: HeadersInit) {
  return NextResponse.json({ error: message }, { status, headers });
}

function isCrossSiteOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return false;

  const expectedHost = (
    request.headers.get("x-forwarded-host") ||
    request.headers.get("host") ||
    new URL(request.url).host
  ).toLowerCase();

  try {
    return new URL(origin).host.toLowerCase() !== expectedHost;
  } catch {
    return true;
  }
}

function sanitizeFilename(rawName: string): string {
  const base = rawName.split(/[\\/]/).pop() || "attachment";
  const cleaned = base.replace(/[\r\n\u0000-\u001f<>:"|?*]+/g, "_").trim();
  return (cleaned || "attachment").slice(0, 120);
}

function hasAllowedExtension(filename: string): boolean {
  const dot = filename.lastIndexOf(".");
  if (dot <= 0) return false;
  return ALLOWED_EXTENSIONS.has(filename.slice(dot).toLowerCase());
}

export async function POST(request: Request) {
  if (isCrossSiteOrigin(request)) {
    return jsonError("Cross-origin quote submissions are not allowed.", 403);
  }

  const rate = checkRateLimit(`quotes:${getClientIp(request)}`, RATE_LIMIT);
  if (!rate.allowed) {
    return jsonError(
      "Too many quote requests from this connection. Please wait a few minutes or contact us on WhatsApp.",
      429,
      { "Retry-After": String(rate.retryAfterSeconds) },
    );
  }

  const contentType = request.headers.get("content-type") || "";
  const isMultipart = contentType.toLowerCase().includes("multipart/form-data");
  const declaredLength = Number(request.headers.get("content-length"));
  const maxAllowedBytes = isMultipart ? MAX_MULTIPART_BODY_BYTES : QUOTE_LIMITS.maxBodyBytes;

  if (Number.isFinite(declaredLength) && declaredLength > maxAllowedBytes) {
    return jsonError(
      isMultipart
        ? "Attached files exceed the 4 MB total upload limit. Please compress them or share via WhatsApp."
        : "Quote request is too large.",
      413,
    );
  }

  let payload: unknown;
  const attachments: QuoteAttachment[] = [];

  if (isMultipart) {
    let formData: FormData;
    try {
      formData = await request.formData();
    } catch {
      return jsonError("Could not read the uploaded form data.", 400);
    }

    const rawPayload = formData.get("payload");
    if (typeof rawPayload !== "string") {
      return jsonError("Missing quote details payload.", 400);
    }
    if (Buffer.byteLength(rawPayload, "utf8") > QUOTE_LIMITS.maxBodyBytes) {
      return jsonError("Quote request details are too large.", 413);
    }

    try {
      payload = JSON.parse(rawPayload);
    } catch {
      return jsonError("Request payload must be valid JSON.", 400);
    }

    const uploadedEntries = formData.getAll("files");
    if (uploadedEntries.length > MAX_ATTACHMENT_COUNT) {
      return jsonError(`Please attach at most ${MAX_ATTACHMENT_COUNT} BOQ files per quote.`, 400);
    }

    let totalBytes = 0;
    for (const entry of uploadedEntries) {
      if (!(entry instanceof File) || entry.size === 0) continue;
      const safeName = sanitizeFilename(entry.name);
      if (!hasAllowedExtension(safeName)) {
        return jsonError(
          `Unsupported file type for "${safeName}". Please upload PDF, Excel, Word, CSV, JPG, PNG, or WebP files.`,
          400,
        );
      }
      totalBytes += entry.size;
      if (totalBytes > MAX_ATTACHMENTS_TOTAL_BYTES) {
        return jsonError(
          "Attached files exceed the 4 MB total limit. Please compress them or share via WhatsApp.",
          413,
        );
      }
      const buffer = Buffer.from(await entry.arrayBuffer());
      attachments.push({
        filename: safeName,
        contentType: entry.type || "application/octet-stream",
        content: buffer,
      });
    }
  } else {
    let rawBody: string;
    try {
      rawBody = await request.text();
    } catch {
      return jsonError("Could not read the request body.", 400);
    }
    if (Buffer.byteLength(rawBody, "utf8") > QUOTE_LIMITS.maxBodyBytes) {
      return jsonError("Quote request is too large.", 413);
    }

    try {
      payload = JSON.parse(rawBody);
    } catch {
      return jsonError("Request body must be valid JSON.", 400);
    }
  }

  // Honeypot trap: automated bots that fill the hidden `website` field are rejected before SMTP delivery.
  if (
    typeof payload === "object" &&
    payload !== null &&
    !Array.isArray(payload) &&
    typeof (payload as Record<string, unknown>).website === "string" &&
    ((payload as Record<string, unknown>).website as string).trim().length > 0
  ) {
    return jsonError("Unable to process this submission.", 400);
  }

  // Ensure file-only submissions still pass validation cleanly by appending the uploaded filenames to notes
  if (
    attachments.length > 0 &&
    typeof payload === "object" &&
    payload !== null &&
    !Array.isArray(payload)
  ) {
    const rec = payload as Record<string, unknown>;
    const existingNotes = typeof rec.notes === "string" ? rec.notes.trim() : "";
    const fileSummary = `Attached BOQ files: ${attachments.map((a) => a.filename).join(", ")}`;
    if (!existingNotes.includes(attachments[0].filename)) {
      rec.notes = existingNotes ? `${existingNotes}\n${fileSummary}` : fileSummary;
    }
  }

  const parsed = parseQuoteRequest(payload);
  if (!parsed.ok) {
    return jsonError(parsed.error, 400);
  }

  let quote;
  try {
    quote = buildQuote(parsed.value);
  } catch (error) {
    console.error("[quotes] Failed to price quote request", error);
    return jsonError("Something went wrong while preparing your quote. Please try again.", 500);
  }

  try {
    await deliverQuote(quote, attachments);
  } catch (error) {
    // The customer's input was fine; our hand-off to the sales team failed.
    const errCode =
      typeof error === "object" && error !== null && "code" in error && typeof error.code === "string"
        ? error.code
        : "UNKNOWN";
    console.error("[quotes] Failed to deliver quote request", quote.quoteReference, errCode, error);
    return jsonError(
      "We couldn't register your quote request right now. Please try again, or send it via WhatsApp.",
      502,
    );
  }

  return NextResponse.json(quote, { status: 201 });
}
