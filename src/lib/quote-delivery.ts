import dns from "node:dns";
import nodemailer from "nodemailer";
import type { Quote } from "@/lib/quote";
import { SITE_CONFIG } from "@/lib/site-config";

dns.setDefaultResultOrder("ipv4first");

const WEBHOOK_TIMEOUT_MS = 8_000;
const SMTP_TIMEOUT_MS = 6_000;

export interface QuoteAttachment {
  filename: string;
  contentType: string;
  content: Buffer;
}

function sanitizeHeader(value: string): string {
  return value.replace(/[\r\n\u0000-\u001f]+/g, " ").trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatLinePrice(amount: number): string {
  return amount > 0 ? `RWF ${Math.round(amount).toLocaleString("en-US")}` : "Price on request";
}

/** Plain-text version of a quote, used for chat webhooks and plain-text email bodies. */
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
        `${index + 1}. ${item.name} [${item.sku}] x ${item.quantity} ${item.unit} = ${formatLinePrice(item.lineTotalRwf)}`,
    ),
    ...quote.customItems.map(
      (item, index) =>
        `${quote.items.length + index + 1}. [Custom] ${item.description} (${item.quantity})`,
    ),
  ];
  if (itemLines.length > 0) lines.push("Items:", ...itemLines);
  if (quote.items.length > 0 && quote.totals.estimatedTotalRwf > 0) {
    lines.push(`Estimated total: RWF ${quote.totals.estimatedTotalRwf.toLocaleString("en-US")}`);
  }
  if (customer.notes) lines.push(`Notes: ${customer.notes}`);

  return lines.filter((line): line is string => line !== null).join("\n");
}

function renderQuoteEmailHtml(
  quote: Quote,
  heading: string,
  intro: string,
  attachments: QuoteAttachment[] = [],
): string {
  const { customer } = quote;
  const metaRows: Array<[string, string]> = [
    ["Reference", quote.quoteReference],
    ["Customer", customer.fullName],
    ...(customer.companyName ? ([["Company", customer.companyName]] as Array<[string, string]>) : []),
    ...(customer.tinNumber ? ([["RRA TIN", customer.tinNumber]] as Array<[string, string]>) : []),
    ["Phone / WhatsApp", customer.phone],
    ...(customer.email ? ([["Email", customer.email]] as Array<[string, string]>) : []),
    [
      customer.fulfillmentMethod || "Fulfillment",
      customer.deliveryLocation,
    ],
    ...(customer.truckAccess ? ([["Truck / Site Access", customer.truckAccess]] as Array<[string, string]>) : []),
    ...(customer.projectType ? ([["Project Type", customer.projectType]] as Array<[string, string]>) : []),
    ...(customer.paymentPreference ? ([["Payment Preference", customer.paymentPreference]] as Array<[string, string]>) : []),
    ...(customer.neededByDate ? ([["Target Date", customer.neededByDate]] as Array<[string, string]>) : []),
  ];

  const metaHtml = metaRows
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:6px 12px 6px 0;color:#475569;font-size:13px;font-weight:600;white-space:nowrap;vertical-align:top;">${escapeHtml(label)}</td>
          <td style="padding:6px 0;color:#0f172a;font-size:13px;vertical-align:top;">${escapeHtml(value)}</td>
        </tr>`,
    )
    .join("");

  const catalogRowsHtml = quote.items
    .map(
      (item, idx) => `
        <tr>
          <td style="padding:8px;border-bottom:1px solid #e2e8f0;font-size:13px;color:#475569;">${idx + 1}</td>
          <td style="padding:8px;border-bottom:1px solid #e2e8f0;font-size:13px;color:#0f172a;">
            <strong>${escapeHtml(item.name)}</strong><br/>
            <span style="font-size:11px;color:#64748b;font-family:monospace;">${escapeHtml(item.sku)}</span>
          </td>
          <td style="padding:8px;border-bottom:1px solid #e2e8f0;font-size:13px;color:#0f172a;white-space:nowrap;">${item.quantity} ${escapeHtml(item.unit)}</td>
          <td style="padding:8px;border-bottom:1px solid #e2e8f0;font-size:13px;color:#0f172a;text-align:right;white-space:nowrap;">${escapeHtml(formatLinePrice(item.lineTotalRwf))}</td>
        </tr>`,
    )
    .join("");

  const customRowsHtml = quote.customItems
    .map(
      (item, idx) => `
        <tr>
          <td style="padding:8px;border-bottom:1px solid #e2e8f0;font-size:13px;color:#475569;">${quote.items.length + idx + 1}</td>
          <td style="padding:8px;border-bottom:1px solid #e2e8f0;font-size:13px;color:#0f172a;">
            <span style="display:inline-block;background:#f1f5f9;color:#334155;font-size:10px;font-weight:700;padding:2px 6px;border-radius:4px;margin-right:6px;">CUSTOM BOQ</span>
            ${escapeHtml(item.description)}
          </td>
          <td style="padding:8px;border-bottom:1px solid #e2e8f0;font-size:13px;color:#0f172a;white-space:nowrap;">${escapeHtml(item.quantity)}</td>
          <td style="padding:8px;border-bottom:1px solid #e2e8f0;font-size:13px;color:#64748b;text-align:right;white-space:nowrap;">To be quoted</td>
        </tr>`,
    )
    .join("");

  const hasItems = quote.items.length > 0 || quote.customItems.length > 0;
  const itemsTableHtml = hasItems
    ? `
      <h3 style="margin:24px 0 8px;font-size:15px;color:#001e56;">Requested Items</h3>
      <table style="width:100%;border-collapse:collapse;border:1px solid #e2e8f0;">
        <thead>
          <tr style="background:#f8fafc;">
            <th style="padding:8px;text-align:left;font-size:11px;text-transform:uppercase;color:#64748b;border-bottom:1px solid #e2e8f0;">#</th>
            <th style="padding:8px;text-align:left;font-size:11px;text-transform:uppercase;color:#64748b;border-bottom:1px solid #e2e8f0;">Material / Description</th>
            <th style="padding:8px;text-align:left;font-size:11px;text-transform:uppercase;color:#64748b;border-bottom:1px solid #e2e8f0;">Qty</th>
            <th style="padding:8px;text-align:right;font-size:11px;text-transform:uppercase;color:#64748b;border-bottom:1px solid #e2e8f0;">Status</th>
          </tr>
        </thead>
        <tbody>
          ${catalogRowsHtml}
          ${customRowsHtml}
        </tbody>
      </table>`
    : "";

  const attachmentsHtml =
    attachments.length > 0
      ? `
      <h3 style="margin:20px 0 8px;font-size:15px;color:#001e56;">Attached BOQ / Drawing Files (${attachments.length})</h3>
      <ul style="margin:0;padding:12px 12px 12px 28px;background:#f0fdf4;border:1px solid #bbf7d0;border-radius:6px;font-size:13px;color:#14532d;">
        ${attachments
          .map(
            (file) =>
              `<li style="margin:2px 0;"><strong>${escapeHtml(file.filename)}</strong> (${Math.max(1, Math.round(file.content.length / 1024))} KB)</li>`,
          )
          .join("")}
      </ul>`
      : "";

  const notesHtml = customer.notes
    ? `
      <h3 style="margin:20px 0 8px;font-size:15px;color:#001e56;">Project Notes / Material List</h3>
      <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:6px;padding:12px;font-size:13px;color:#0f172a;white-space:pre-wrap;">${escapeHtml(customer.notes)}</div>`
    : "";

  return `
    <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;max-width:680px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:8px;overflow:hidden;">
      <div style="background:#001e56;color:#ffffff;padding:20px 24px;border-bottom:3px solid #d40001;">
        <div style="font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#cbd5e1;">${escapeHtml(SITE_CONFIG.legalName)} · Gisozi, Kigali</div>
        <h2 style="margin:6px 0 0;font-size:20px;line-height:1.25;">${escapeHtml(heading)}</h2>
      </div>
      <div style="padding:24px;">
        <p style="margin:0 0 16px;font-size:14px;color:#334155;line-height:1.5;">${escapeHtml(intro)}</p>
        <table style="width:100%;border-collapse:collapse;">${metaHtml}</table>
        ${itemsTableHtml}
        ${attachmentsHtml}
        ${notesHtml}
        <p style="margin:24px 0 0;padding-top:16px;border-top:1px solid #e2e8f0;font-size:12px;color:#64748b;">
          ${escapeHtml(SITE_CONFIG.legalName)} · ${escapeHtml(SITE_CONFIG.landmark)}<br/>
          Phone / WhatsApp: ${escapeHtml(SITE_CONFIG.phoneDisplay)} · Alt: ${escapeHtml(SITE_CONFIG.secondaryPhoneDisplay)} · Email: ${escapeHtml(SITE_CONFIG.email)}
        </p>
      </div>
    </div>`;
}

function cleanEnv(value: string | undefined): string {
  if (!value) return "";
  return value.trim().replace(/^["']+|["']+$/g, "").trim();
}

function getSmtpConfig() {
  const rawPass = cleanEnv(process.env.SMTP_PASS || process.env.SMTP_PASSWORD);
  if (!rawPass) return null;

  const user = cleanEnv(
    process.env.SMTP_USER ||
      process.env.SMTP_USERNAME ||
      process.env.SMTP_EMAIL ||
      process.env.QUOTE_TO_EMAIL ||
      SITE_CONFIG.email,
  );
  if (!user) return null;

  const isGmailUser = user.toLowerCase().endsWith("@gmail.com");
  const rawHost = cleanEnv(process.env.SMTP_HOST) || "smtp.gmail.com";
  const host = isGmailUser ? "smtp.gmail.com" : rawHost;
  const parsedPort = Number(cleanEnv(process.env.SMTP_PORT) || "465");
  const port = isGmailUser
    ? parsedPort === 587
      ? 587
      : 465
    : Number.isFinite(parsedPort) && parsedPort > 0 && parsedPort !== 25
      ? parsedPort
      : 465;
  const pass = rawPass.replace(/\s+/g, "");
  const from = cleanEnv(process.env.SMTP_FROM) || `"${SITE_CONFIG.name}" <${user}>`;
  const to = cleanEnv(process.env.QUOTE_TO_EMAIL) || SITE_CONFIG.email;

  return {
    host,
    port,
    secure: port === 465,
    isGmailUser,
    user,
    pass,
    from,
    to,
  };
}

function isTransientConnectionError(error: unknown): boolean {
  if (typeof error !== "object" || error === null || !("code" in error)) return false;
  const code = String(error.code);
  return code === "ETIMEDOUT" || code === "ECONNECTION" || code === "ESOCKET" || code === "ECONNREFUSED";
}

async function sendWithTransport(
  smtp: NonNullable<ReturnType<typeof getSmtpConfig>>,
  port: number,
  quote: Quote,
  attachments: QuoteAttachment[],
): Promise<void> {
  const secure = port === 465;
  const transporter = nodemailer.createTransport({
    host: smtp.host,
    port,
    secure,
    ...(secure ? {} : { requireTLS: true }),
    auth: {
      user: smtp.user,
      pass: smtp.pass,
    },
    connectionTimeout: SMTP_TIMEOUT_MS,
    greetingTimeout: SMTP_TIMEOUT_MS,
    socketTimeout: SMTP_TIMEOUT_MS,
    tls: {
      servername: smtp.host,
    },
  });

  const plainText = formatQuoteSummary(quote);
  const safeName = sanitizeHeader(quote.customer.fullName);
  const safeCompany = sanitizeHeader(quote.customer.companyName);
  const companySuffix = safeCompany ? ` (${safeCompany})` : "";
  const safeReplyTo = sanitizeHeader(quote.customer.email);

  try {
    // Send ONLY to the store's own sales inbox (never relay unsolicited emails to unverified third parties)
    await transporter.sendMail({
      from: smtp.from,
      to: smtp.to,
      replyTo: safeReplyTo || undefined,
      subject: `[Quote ${quote.quoteReference}] ${safeName}${companySuffix}`,
      text: plainText,
      html: renderQuoteEmailHtml(
        quote,
        `New Quote Request · ${quote.quoteReference}`,
        `A new contractor/customer quote request was submitted on the Isange Hardware website.`,
        attachments,
      ),
      ...(attachments.length > 0
        ? {
            attachments: attachments.map((file) => ({
              filename: file.filename,
              content: file.content,
              contentType: file.contentType,
            })),
          }
        : {}),
    });
  } finally {
    transporter.close();
  }
}

async function sendQuoteEmails(quote: Quote, attachments: QuoteAttachment[]): Promise<boolean> {
  const smtp = getSmtpConfig();
  if (!smtp) return false;

  try {
    await sendWithTransport(smtp, smtp.port, quote, attachments);
  } catch (error) {
    if (smtp.isGmailUser && isTransientConnectionError(error)) {
      const fallbackPort = smtp.port === 465 ? 587 : 465;
      await sendWithTransport(smtp, fallbackPort, quote, attachments);
    } else {
      throw error;
    }
  }

  return true;
}

async function sendQuoteWebhook(quote: Quote): Promise<boolean> {
  const webhookUrl = process.env.QUOTE_WEBHOOK_URL?.trim();
  if (!webhookUrl) return false;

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

  return true;
}

export type DeliveryChannel = "smtp" | "webhook" | "log";

/**
 * Hands a finished quote to the sales team.
 *
 * - If SMTP_USER and SMTP_PASS are set, sends a formatted quote email via SMTP
 *   (defaulting to Gmail SMTP on port 465) to QUOTE_TO_EMAIL / SITE_CONFIG.email.
 * - If QUOTE_WEBHOOK_URL is set, also POSTs the quote JSON to the webhook.
 * - If neither is configured, writes the quote to server logs so it is not silently lost.
 */
export async function deliverQuote(
  quote: Quote,
  attachments: QuoteAttachment[] = [],
): Promise<DeliveryChannel[]> {
  const channels: DeliveryChannel[] = [];
  if (await sendQuoteEmails(quote, attachments)) channels.push("smtp");
  if (await sendQuoteWebhook(quote)) channels.push("webhook");

  if (channels.length === 0) {
    console.info(
      "[quotes] Neither SMTP nor QUOTE_WEBHOOK_URL is configured; recording this quote in the server logs only.",
      JSON.stringify(quote),
    );
    channels.push("log");
  }

  return channels;
}
