import { NextResponse } from "next/server";
import { buildQuote, parseQuoteRequest, QUOTE_LIMITS } from "@/lib/quote";
import { deliverQuote } from "@/lib/quote-delivery";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

export const runtime = "nodejs";

const RATE_LIMIT = { limit: 10, windowMs: 10 * 60 * 1000 };

function jsonError(message: string, status: number, headers?: HeadersInit) {
  return NextResponse.json({ error: message }, { status, headers });
}

export async function POST(request: Request) {
  const rate = checkRateLimit(`quotes:${getClientIp(request)}`, RATE_LIMIT);
  if (!rate.allowed) {
    return jsonError(
      "Too many quote requests from this connection. Please wait a few minutes or contact us on WhatsApp.",
      429,
      { "Retry-After": String(rate.retryAfterSeconds) },
    );
  }

  const declaredLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(declaredLength) && declaredLength > QUOTE_LIMITS.maxBodyBytes) {
    return jsonError("Quote request is too large.", 413);
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return jsonError("Could not read the request body.", 400);
  }
  if (Buffer.byteLength(rawBody, "utf8") > QUOTE_LIMITS.maxBodyBytes) {
    return jsonError("Quote request is too large.", 413);
  }

  let payload: unknown;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return jsonError("Request body must be valid JSON.", 400);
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

  let channels;
  try {
    channels = await deliverQuote(quote);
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
      { "X-Quote-Delivery-Error": errCode },
    );
  }

  return NextResponse.json(quote, {
    status: 201,
    headers: { "X-Quote-Delivery": channels.join(",") },
  });
}
