import { describe, expect, it } from "vitest";
import { PRODUCTS } from "@/data/products";
import {
  buildQuote,
  generateQuoteReference,
  parseQuoteRequest,
  QUOTE_LIMITS,
} from "@/lib/quote";

const NOW = new Date("2026-12-10T09:00:00Z");
const bulkProduct = PRODUCTS.find((p) => p.bulkDiscountPercent > 0 && p.bulkMinQty > 1)!;
const plainProduct = PRODUCTS[0];
const otherProduct = PRODUCTS.find((p) => p.id !== bulkProduct.id)!;

function validBody(overrides: Record<string, unknown> = {}) {
  return {
    fullName: "Jean Paul Habimana",
    phone: "+250 788 123 456",
    deliveryLocation: "Gasabo — Gisozi / Kagugu / Kacyiru",
    items: [{ productId: plainProduct.id, quantity: 2 }],
    ...overrides,
  };
}

function parseOk(body: unknown) {
  const result = parseQuoteRequest(body, NOW);
  if (!result.ok) throw new Error(`Expected valid request, got: ${result.error}`);
  return result.value;
}

function parseError(body: unknown) {
  const result = parseQuoteRequest(body, NOW);
  if (result.ok) throw new Error("Expected request to be rejected");
  return result.error;
}

describe("parseQuoteRequest", () => {
  it("accepts a minimal valid request", () => {
    const value = parseOk(validBody());
    expect(value.customer.fullName).toBe("Jean Paul Habimana");
    expect(value.items).toEqual([{ productId: plainProduct.id, quantity: 2 }]);
  });

  it("requires name, phone and delivery location", () => {
    expect(parseError(validBody({ fullName: " " }))).toMatch(/required/i);
    expect(parseError(validBody({ phone: "" }))).toMatch(/required/i);
    expect(parseError(validBody({ deliveryLocation: undefined }))).toMatch(/required/i);
  });

  it("rejects non-object bodies", () => {
    expect(parseError(null)).toMatch(/JSON object/);
    expect(parseError([])).toMatch(/JSON object/);
    expect(parseError("hello")).toMatch(/JSON object/);
  });

  it("rejects fractional, zero, negative and non-numeric quantities", () => {
    for (const quantity of [1.5, 0, -3, "2", null, Number.NaN]) {
      const error = parseError(validBody({ items: [{ productId: plainProduct.id, quantity }] }));
      expect(error).toMatch(/whole number/);
    }
  });

  it("rejects unknown products instead of silently dropping them", () => {
    const error = parseError(validBody({ items: [{ productId: "nope", quantity: 1 }] }));
    expect(error).toMatch(/no longer available/);
  });

  it("merges duplicate product lines", () => {
    const value = parseOk(
      validBody({
        items: [
          { productId: plainProduct.id, quantity: 2 },
          { productId: plainProduct.id, quantity: 3 },
        ],
      }),
    );
    expect(value.items).toEqual([{ productId: plainProduct.id, quantity: 5 }]);
  });

  it("enforces quantity and line-count limits", () => {
    const tooMany = QUOTE_LIMITS.maxQuantityPerLine + 1;
    expect(parseError(validBody({ items: [{ productId: plainProduct.id, quantity: tooMany }] }))).toMatch(
      /too large/,
    );

    const manyLines = Array.from({ length: QUOTE_LIMITS.maxCatalogLines + 1 }, () => ({
      productId: plainProduct.id,
      quantity: 1,
    }));
    expect(parseError(validBody({ items: manyLines }))).toMatch(/limit a quote/);
  });

  it("enforces text length limits", () => {
    expect(parseError(validBody({ notes: "x".repeat(QUOTE_LIMITS.notes + 1) }))).toMatch(/Notes/);
    expect(parseError(validBody({ fullName: "x".repeat(QUOTE_LIMITS.fullName + 1) }))).toMatch(
      /Full name/,
    );
  });

  it("rejects non-text fields", () => {
    expect(parseError(validBody({ fullName: 42 }))).toMatch(/must be text/);
  });

  it("validates phone numbers", () => {
    expect(parseError(validBody({ phone: "abc" }))).toMatch(/valid phone/);
    expect(parseError(validBody({ phone: "12345" }))).toMatch(/valid phone/);
    expect(parseOk(validBody({ phone: "0788 123 456" })).customer.phone).toBe("0788 123 456");
  });

  it("validates optional email", () => {
    expect(parseError(validBody({ email: "not-an-email" }))).toMatch(/email/i);
    expect(parseOk(validBody({ email: "buyer@company.rw" })).customer.email).toBe("buyer@company.rw");
    expect(parseOk(validBody({ email: "" })).customer.email).toBe("");
  });

  it("validates optional commercial procurement fields and TIN number", () => {
    expect(parseError(validBody({ tinNumber: "ABC-123" }))).toMatch(/TIN/);
    expect(parseError(validBody({ tinNumber: "12345" }))).toMatch(/TIN/);
    const value = parseOk(
      validBody({
        tinNumber: "102345678",
        fulfillmentMethod: "Site Delivery",
        truckAccess: "5-Ton Flatbed",
        paymentPreference: "Bank Transfer / EFT",
      }),
    );
    expect(value.customer.tinNumber).toBe("102345678");
    expect(value.customer.fulfillmentMethod).toBe("Site Delivery");
    expect(value.customer.truckAccess).toBe("5-Ton Flatbed");
    expect(value.customer.paymentPreference).toBe("Bank Transfer / EFT");
  });

  it("validates the optional target date", () => {
    expect(parseOk(validBody({ neededByDate: "2026-12-20" })).customer.neededByDate).toBe("2026-12-20");
    expect(parseError(validBody({ neededByDate: "2026-02-30" }))).toMatch(/valid date/);
    expect(parseError(validBody({ neededByDate: "tomorrow" }))).toMatch(/valid date/);
    expect(parseError(validBody({ neededByDate: "2026-12-01" }))).toMatch(/past/);
    expect(parseError(validBody({ neededByDate: "2031-01-01" }))).toMatch(/2 years/);
    // Yesterday in UTC is still allowed to cover timezone differences.
    expect(parseOk(validBody({ neededByDate: "2026-12-09" })).customer.neededByDate).toBe("2026-12-09");
  });

  it("requires at least one item, custom line or note", () => {
    expect(parseError(validBody({ items: [] }))).toMatch(/at least one/);
    expect(parseOk(validBody({ items: [], notes: "100 bags cement" })).customer.notes).toBe(
      "100 bags cement",
    );
    expect(
      parseOk(validBody({ items: [], customItems: [{ description: "Binding wire", quantity: "20" }] }))
        .customItems,
    ).toEqual([{ description: "Binding wire", quantity: "20" }]);
  });

  it("ignores blank custom lines and defaults their quantity to 1", () => {
    const value = parseOk(
      validBody({
        customItems: [
          { description: "  ", quantity: "5" },
          { description: " Y16 rebar ", quantity: "" },
        ],
      }),
    );
    expect(value.customItems).toEqual([{ description: "Y16 rebar", quantity: "1" }]);
  });

  it("limits custom line description and quantity length", () => {
    const long = "x".repeat(QUOTE_LIMITS.customDescription + 1);
    expect(parseError(validBody({ customItems: [{ description: long, quantity: "1" }] }))).toMatch(
      /description/,
    );
  });
});

describe("buildQuote", () => {
  it("prices from the server catalog and keeps totals consistent", () => {
    const request = parseOk(
      validBody({
        items: [
          { productId: otherProduct.id, quantity: 2 },
          { productId: bulkProduct.id, quantity: bulkProduct.bulkMinQty },
        ],
      }),
    );
    const quote = buildQuote(request, NOW, "ISG-Q-TEST");

    expect(quote.quoteReference).toBe("ISG-Q-TEST");
    expect(quote.submittedAt).toBe(NOW.toISOString());

    const bulkLine = quote.items.find((line) => line.productId === bulkProduct.id)!;
    expect(bulkLine.quantity).toBe(bulkProduct.bulkMinQty);
    expect(bulkLine.discountPercent).toBe(bulkProduct.bulkDiscountPercent);
    expect(bulkLine.lineSavingsRwf).toBeGreaterThan(0);

    const sum = (pick: (line: (typeof quote.items)[number]) => number) =>
      quote.items.reduce((total, line) => total + pick(line), 0);
    expect(quote.totals.estimatedTotalRwf).toBe(sum((l) => l.lineTotalRwf));
    expect(quote.totals.totalSavingsRwf).toBe(sum((l) => l.lineSavingsRwf));
    expect(quote.totals.subtotalRwf).toBe(
      quote.totals.estimatedTotalRwf + quote.totals.totalSavingsRwf,
    );
    // Each line is priced exactly for the quantity that is displayed.
    for (const line of quote.items) {
      expect(line.lineTotalRwf).toBe(line.unitPriceRwf * line.quantity);
    }
  });

  it("applies the bulk discount only at the threshold", () => {
    const below = buildQuote(
      parseOk(validBody({ items: [{ productId: bulkProduct.id, quantity: bulkProduct.bulkMinQty - 1 }] })),
      NOW,
    );
    const at = buildQuote(
      parseOk(validBody({ items: [{ productId: bulkProduct.id, quantity: bulkProduct.bulkMinQty }] })),
      NOW,
    );
    expect(below.items[0].discountPercent).toBe(0);
    expect(at.items[0].discountPercent).toBe(bulkProduct.bulkDiscountPercent);
  });

  it("ignores any client-supplied prices", () => {
    const request = parseOk(
      validBody({ items: [{ productId: plainProduct.id, quantity: 1, priceRwf: 1, unitPriceRwf: 1 }] }),
    );
    const quote = buildQuote(request, NOW);
    expect(quote.items[0].unitPriceRwf).toBe(plainProduct.priceRwf);
  });
});

describe("generateQuoteReference", () => {
  it("uses the date and a 6-character readable suffix", () => {
    expect(generateQuoteReference(NOW)).toMatch(/^ISG-Q-20261210-[A-HJKMNP-Z2-9]{6}$/);
  });

  it("is built from the injected random source", () => {
    expect(generateQuoteReference(NOW, () => 0)).toBe("ISG-Q-20261210-AAAAAA");
  });

  it("does not collide across many draws", () => {
    const refs = new Set(Array.from({ length: 5_000 }, () => generateQuoteReference(NOW)));
    expect(refs.size).toBe(5_000);
  });
});
