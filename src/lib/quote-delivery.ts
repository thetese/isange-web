import type { Quote } from "@/lib/quote";

const WEBHOOK_TIMEOUT_MS = 8_000;

/** Plain-text version of a quote, used as the message body for chat-style webhooks. */
export function formatQuoteSummary(quote: Quote): string {
  const { customer } = quote;
  const lines = [
    `New quote request ${quote.quoteReference}`,
    `Name: ${customer.fullName}${customer.companyName ? ` (${customer.companyName})` : ""}`,
    customer.tinNumber ? `RRA TIN: ${customer.tinNumber}` : null,
    `Phone: ${customer.phone}${customer.email ? ` | Email: ${customer.email}` : ""}`,
    `${customer.fulfillmentMethod ? `${customer.fulfillmentMethod}: ` : "Delivery: "}${customer.deliveryLocation}`,
    customer.truckAccess ? `Vehicle / Access: ${customer.truckAccess}` : null,
    customer.projectType ? `Project: ${customer.projectType}` : null,
    customer.paymentPreference ? `Payment: ${customer.paymentPreference}` : null,
    customer.neededByDate ? `Needed by: ${customer.neededByDate}` : null,
  ];

  const itemLines = [
    ...quote.items.map(
      (item, index) =>
        `${index + 1}. ${item.name} [${item.sku}] x ${item.quantity} ${item.unit} = RWF ${item.lineTotalRwf.toLocaleString("en-US")}`,
    ),
    ...quote.customItems.map(
      (item, index) => `${quote.items.length + index + 1}. [Custom] ${item.description} (${item.quantity})`,
    ),
  ];
  if (itemLines.length > 0) lines.push("Items:", ...itemLines);
  if (quote.items.length > 0) {
    lines.push(`Estimated total: RWF ${quote.totals.estimatedTotalRwf.toLocaleString("en-US")}`);
  }
  if (customer.notes) lines.push(`Notes: ${customer.notes}`);

  return lines.filter((line): line is string => line !== null).join("\n");
}

/**
 * Hands a finished quote to the sales team.
 *
 * - If QUOTE_WEBHOOK_URL is set, the quote is POSTed there as JSON
 *   ({ event, text, quote }). Works with Slack/Discord-style incoming webhooks,
 *   Zapier, Make, n8n, or your own endpoint. Throws if delivery fails.
 * - If it is not set, the quote is written to the server logs so it is not silently lost.
 */
export async function deliverQuote(quote: Quote): Promise<void> {
  const webhookUrl = process.env.QUOTE_WEBHOOK_URL?.trim();

  if (!webhookUrl) {
    console.info(
      "[quotes] QUOTE_WEBHOOK_URL is not set; recording this quote in the server logs only.",
      JSON.stringify(quote),
    );
    return;
  }

  const headers: Record<string, string> = { "Content-Type": "application/json" };
  const secret = process.env.QUOTE_WEBHOOK_SECRET?.trim();
  if (secret) headers.Authorization = `Bearer ${secret}`;

  const response = await fetch(webhookUrl, {
    method: "POST",
    headers,
    body: JSON.stringify({
      event: "quote.created",
      text: formatQuoteSummary(quote),
      quote,
    }),
    signal: AbortSignal.timeout(WEBHOOK_TIMEOUT_MS),
  });

  if (!response.ok) {
    throw new Error(`Quote webhook responded with HTTP ${response.status}`);
  }
}
