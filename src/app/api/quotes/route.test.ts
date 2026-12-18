import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import nodemailer from "nodemailer";
import { PRODUCTS } from "@/data/products";
import { POST } from "./route";

let ipCounter = 0;

function makeRequest(body: unknown, init: { ip?: string; raw?: string; headers?: HeadersInit } = {}) {
  ipCounter += 1;
  return new Request("http://localhost/api/quotes", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-real-ip": init.ip ?? `198.51.100.${ipCounter}`,
      ...init.headers,
    },
    body: init.raw ?? JSON.stringify(body),
  });
}

const goodBody = {
  fullName: "Jean Paul Habimana",
  phone: "+250788123456",
  deliveryLocation: "Yard Pickup — Isange Depot (Gisozi)",
  items: [{ productId: PRODUCTS[0].id, quantity: 3 }],
};

beforeEach(() => {
  vi.stubEnv("SMTP_USER", "");
  vi.stubEnv("SMTP_PASS", "");
  vi.stubEnv("QUOTE_WEBHOOK_URL", "");
  vi.spyOn(console, "info").mockImplementation(() => {});
  vi.spyOn(console, "warn").mockImplementation(() => {});
  vi.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe("POST /api/quotes", () => {
  it("creates a quote and records it in the logs when no delivery channel is configured", async () => {
    const response = await POST(makeRequest(goodBody));
    expect(response.status).toBe(201);
    expect(response.headers.get("x-quote-delivery")).toBeNull();

    const quote = await response.json();
    expect(quote.quoteReference).toMatch(/^ISG-Q-\d{8}-[A-Z2-9]{6}$/);
    expect(quote.items[0].quantity).toBe(3);
    expect(quote.totals.estimatedTotalRwf).toBeGreaterThan(0);
    expect(console.info).toHaveBeenCalled();
  });

  it("sends SMTP email ONLY to the store inbox (no third-party spam relay) and strips header newlines", async () => {
    vi.stubEnv("SMTP_HOST", "smtp.gmail.com");
    vi.stubEnv("SMTP_PORT", "465");
    vi.stubEnv("SMTP_USER", "isangehardware@gmail.com");
    vi.stubEnv("SMTP_PASS", "abcd efgh ijkl mnop");
    vi.stubEnv("QUOTE_TO_EMAIL", "isangehardware@gmail.com");

    const sendMail = vi.fn().mockResolvedValue({ messageId: "<test@gmail.com>" });
    const close = vi.fn();
    const createTransportSpy = vi
      .spyOn(nodemailer, "createTransport")
      .mockReturnValue({ sendMail, close } as unknown as ReturnType<typeof nodemailer.createTransport>);

    const response = await POST(
      makeRequest({
        ...goodBody,
        fullName: "Jean Paul\r\nBcc: victim@evil.com",
        companyName: "Kigali Builders Ltd",
        email: "buyer@example.com",
      }),
    );
    expect(response.status).toBe(201);

    expect(createTransportSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        host: "smtp.gmail.com",
        port: 465,
        secure: true,
        auth: {
          user: "isangehardware@gmail.com",
          pass: "abcdefghijklmnop",
        },
      }),
    );
    expect(sendMail).toHaveBeenCalledTimes(1);
    expect(sendMail.mock.calls[0][0]).toMatchObject({
      to: "isangehardware@gmail.com",
      replyTo: "buyer@example.com",
    });
    expect(sendMail.mock.calls[0][0].subject).not.toMatch(/[\r\n]/);
    expect(sendMail.mock.calls[0][0].html).toContain("Kigali Builders Ltd");
    expect(close).toHaveBeenCalledTimes(1);
  });

  it("blocks cross-origin browser requests with 403", async () => {
    const response = await POST(
      makeRequest(goodBody, {
        headers: { origin: "https://evil.example.com", host: "isange-web.vercel.app" },
      }),
    );
    expect(response.status).toBe(403);
  });

  it("rejects bot submissions that fill the hidden honeypot field without calling SMTP", async () => {
    vi.stubEnv("SMTP_USER", "isangehardware@gmail.com");
    vi.stubEnv("SMTP_PASS", "abcd efgh ijkl mnop");
    const createTransportSpy = vi.spyOn(nodemailer, "createTransport");

    const response = await POST(makeRequest({ ...goodBody, website: "https://spam.example.com" }));
    expect(response.status).toBe(400);
    expect(createTransportSpy).not.toHaveBeenCalled();
  });

  it("returns 502 without leaking internal error codes when SMTP delivery fails", async () => {
    vi.stubEnv("SMTP_USER", "isangehardware@gmail.com");
    vi.stubEnv("SMTP_PASS", "abcd efgh ijkl mnop");

    const sendMail = vi.fn().mockRejectedValue(Object.assign(new Error("Invalid login"), { code: "EAUTH" }));
    const close = vi.fn();
    vi.spyOn(nodemailer, "createTransport").mockReturnValue({
      sendMail,
      close,
    } as unknown as ReturnType<typeof nodemailer.createTransport>);

    const response = await POST(makeRequest(goodBody));
    expect(response.status).toBe(502);
    expect(response.headers.get("x-quote-delivery-error")).toBeNull();
    expect((await response.json()).error).toMatch(/couldn't register/i);
    expect(close).toHaveBeenCalledTimes(1);
  });

  it("forwards the quote to the configured webhook", async () => {
    vi.stubEnv("QUOTE_WEBHOOK_URL", "https://hooks.example.com/quotes");
    vi.stubEnv("QUOTE_WEBHOOK_SECRET", "s3cret");
    const fetchMock = vi.fn().mockResolvedValue(new Response("ok", { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);

    const response = await POST(makeRequest(goodBody));
    expect(response.status).toBe(201);

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://hooks.example.com/quotes");
    expect(init.headers.Authorization).toBe("Bearer s3cret");
    const sent = JSON.parse(init.body);
    expect(sent.event).toBe("quote.created");
    expect(sent.text).toContain("Jean Paul Habimana");
    expect(sent.quote.quoteReference).toMatch(/^ISG-Q-/);
  });

  it("returns 502, not a false success, when delivery fails", async () => {
    vi.stubEnv("QUOTE_WEBHOOK_URL", "https://hooks.example.com/quotes");
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("nope", { status: 500 })));

    const response = await POST(makeRequest(goodBody));
    expect(response.status).toBe(502);
    expect((await response.json()).error).toMatch(/couldn't register/i);
  });

  it("returns 502 when the webhook is unreachable", async () => {
    vi.stubEnv("QUOTE_WEBHOOK_URL", "https://hooks.example.com/quotes");
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("network down")));

    const response = await POST(makeRequest(goodBody));
    expect(response.status).toBe(502);
  });

  it("returns 400 for malformed JSON", async () => {
    const response = await POST(makeRequest(null, { raw: "{not json" }));
    expect(response.status).toBe(400);
    expect((await response.json()).error).toMatch(/valid JSON/);
  });

  it("returns 400 with a specific message for invalid input", async () => {
    const response = await POST(
      makeRequest({ ...goodBody, items: [{ productId: PRODUCTS[0].id, quantity: 1.5 }] }),
    );
    expect(response.status).toBe(400);
    expect((await response.json()).error).toMatch(/whole number/);
  });

  it("returns 413 for oversized bodies", async () => {
    const response = await POST(makeRequest({ ...goodBody, notes: "x".repeat(70 * 1024) }));
    expect(response.status).toBe(413);
  });

  it("rate limits repeated requests from the same address", async () => {
    const ip = "203.0.113.77";
    const statuses: number[] = [];
    for (let i = 0; i < 7; i += 1) {
      statuses.push((await POST(makeRequest(goodBody, { ip }))).status);
    }
    expect(statuses.slice(0, 5).every((status) => status === 201)).toBe(true);
    expect(statuses.slice(5)).toEqual([429, 429]);

    const blocked = await POST(makeRequest(goodBody, { ip }));
    expect(blocked.headers.get("Retry-After")).toMatch(/^\d+$/);
  });

  it("accepts multipart/form-data with BOQ file attachments and passes them to SMTP", async () => {
    vi.stubEnv("SMTP_USER", "isangehardware@gmail.com");
    vi.stubEnv("SMTP_PASS", "abcd efgh ijkl mnop");
    vi.stubEnv("QUOTE_TO_EMAIL", "isangehardware@gmail.com");

    const sendMail = vi.fn().mockResolvedValue({ messageId: "<att@gmail.com>" });
    const close = vi.fn();
    vi.spyOn(nodemailer, "createTransport").mockReturnValue({
      sendMail,
      close,
    } as unknown as ReturnType<typeof nodemailer.createTransport>);

    const formData = new FormData();
    formData.append(
      "payload",
      JSON.stringify({
        fullName: "Alice Mukamana",
        phone: "+250791961509",
        deliveryLocation: "Kibagabaga, Kigali",
        items: [],
        customItems: [],
      }),
    );
    formData.append(
      "files",
      new File(["item,qty\ncement,50\n"], "site-boq.csv", { type: "text/csv" }),
    );

    const req = new Request("http://localhost/api/quotes", {
      method: "POST",
      headers: { "x-real-ip": "198.51.100.250" },
      body: formData,
    });
    const response = await POST(req);
    expect(response.status).toBe(201);
    expect(sendMail).toHaveBeenCalledTimes(1);
    expect(sendMail.mock.calls[0][0].attachments).toHaveLength(1);
    expect(sendMail.mock.calls[0][0].attachments[0].filename).toBe("site-boq.csv");
  });

  it("rejects disallowed file extensions in multipart uploads", async () => {
    const formData = new FormData();
    formData.append("payload", JSON.stringify(goodBody));
    formData.append("files", new File(["bad"], "malware.exe", { type: "application/octet-stream" }));

    const req = new Request("http://localhost/api/quotes", {
      method: "POST",
      headers: { "x-real-ip": "198.51.100.251" },
      body: formData,
    });
    const response = await POST(req);
    expect(response.status).toBe(400);
    expect((await response.json()).error).toMatch(/Unsupported file type/i);
  });
});
