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
      "x-forwarded-for": init.ip ?? `198.51.100.${ipCounter}`,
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

    const quote = await response.json();
    expect(quote.quoteReference).toMatch(/^ISG-Q-\d{8}-[A-Z2-9]{6}$/);
    expect(quote.items[0].quantity).toBe(3);
    expect(quote.totals.estimatedTotalRwf).toBeGreaterThan(0);
    expect(console.info).toHaveBeenCalled();
  });

  it("sends an SMTP email to the sales desk and confirmation copy when SMTP is configured", async () => {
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
    expect(sendMail).toHaveBeenCalledTimes(2);
    expect(sendMail.mock.calls[0][0]).toMatchObject({
      to: "isangehardware@gmail.com",
      replyTo: "buyer@example.com",
    });
    expect(sendMail.mock.calls[0][0].subject).toContain("Jean Paul Habimana");
    expect(sendMail.mock.calls[0][0].html).toContain("Kigali Builders Ltd");
    expect(sendMail.mock.calls[1][0]).toMatchObject({
      to: "buyer@example.com",
      replyTo: "isangehardware@gmail.com",
    });
    expect(close).toHaveBeenCalledTimes(1);
  });

  it("returns 502 when SMTP delivery fails", async () => {
    vi.stubEnv("SMTP_USER", "isangehardware@gmail.com");
    vi.stubEnv("SMTP_PASS", "abcd efgh ijkl mnop");

    const sendMail = vi.fn().mockRejectedValue(new Error("Invalid login"));
    const close = vi.fn();
    vi.spyOn(nodemailer, "createTransport").mockReturnValue({
      sendMail,
      close,
    } as unknown as ReturnType<typeof nodemailer.createTransport>);

    const response = await POST(makeRequest(goodBody));
    expect(response.status).toBe(502);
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
    for (let i = 0; i < 12; i += 1) {
      statuses.push((await POST(makeRequest(goodBody, { ip }))).status);
    }
    expect(statuses.slice(0, 10).every((status) => status === 201)).toBe(true);
    expect(statuses.slice(10)).toEqual([429, 429]);

    const blocked = await POST(makeRequest(goodBody, { ip }));
    expect(blocked.headers.get("Retry-After")).toMatch(/^\d+$/);
  });
});
