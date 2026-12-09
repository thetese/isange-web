import { NextResponse } from "next/server";
import { calculateLinePricing, PRODUCT_BY_ID } from "@/data/products";

interface QuoteRequestItem {
  productId: string;
  quantity: number;
}

interface CustomBoqItem {
  description: string;
  quantity: string;
}

interface QuoteRequestBody {
  fullName?: string;
  companyName?: string;
  phone?: string;
  email?: string;
  deliveryLocation?: string;
  projectType?: string;
  neededByDate?: string;
  notes?: string;
  items?: QuoteRequestItem[];
  customItems?: CustomBoqItem[];
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as QuoteRequestBody;

    const fullName = typeof body.fullName === "string" ? body.fullName.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const deliveryLocation =
      typeof body.deliveryLocation === "string" ? body.deliveryLocation.trim() : "";
    const notes = typeof body.notes === "string" ? body.notes.trim() : "";
    const companyName = typeof body.companyName === "string" ? body.companyName.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const projectType = typeof body.projectType === "string" ? body.projectType.trim() : "";
    const neededByDate = typeof body.neededByDate === "string" ? body.neededByDate.trim() : "";

    if (!fullName || !phone || !deliveryLocation) {
      return NextResponse.json(
        { error: "Full name, phone/WhatsApp number, and delivery location are required." },
        { status: 400 },
      );
    }

    const rawItems = Array.isArray(body.items) ? body.items : [];
    const rawCustomItems = Array.isArray(body.customItems) ? body.customItems : [];

    const verifiedItems = rawItems
      .map((entry) => {
        if (
          typeof entry !== "object" ||
          entry === null ||
          typeof entry.productId !== "string" ||
          typeof entry.quantity !== "number" ||
          !Number.isFinite(entry.quantity) ||
          entry.quantity < 1
        ) {
          return null;
        }
        const product = PRODUCT_BY_ID.get(entry.productId);
        if (!product) return null;
        const pricing = calculateLinePricing(product, entry.quantity);
        return {
          productId: product.id,
          sku: product.sku,
          name: product.name,
          unit: product.unit,
          quantity: Math.floor(entry.quantity),
          unitPriceRwf: pricing.effectiveUnitPrice,
          discountPercent: pricing.discountPercent,
          lineSavingsRwf: pricing.lineSavings,
          lineTotalRwf: pricing.lineTotal,
        };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);

    const validCustomItems = rawCustomItems
      .filter(
        (item) =>
          typeof item === "object" &&
          item !== null &&
          typeof item.description === "string" &&
          item.description.trim().length > 0,
      )
      .map((item) => ({
        description: item.description.trim(),
        quantity: typeof item.quantity === "string" && item.quantity.trim() ? item.quantity.trim() : "1",
      }));

    if (verifiedItems.length === 0 && validCustomItems.length === 0 && notes.length === 0) {
      return NextResponse.json(
        {
          error:
            "Please include at least one catalog item, custom BOQ line, or material list note.",
        },
        { status: 400 },
      );
    }

    const subtotalRwf = verifiedItems.reduce(
      (sum, item) => sum + item.lineTotalRwf + item.lineSavingsRwf,
      0,
    );
    const totalSavingsRwf = verifiedItems.reduce((sum, item) => sum + item.lineSavingsRwf, 0);
    const estimatedTotalRwf = verifiedItems.reduce((sum, item) => sum + item.lineTotalRwf, 0);

    const now = new Date();
    const y = now.getUTCFullYear();
    const m = String(now.getUTCMonth() + 1).padStart(2, "0");
    const d = String(now.getUTCDate()).padStart(2, "0");
    const suffix = Math.floor(1000 + Math.random() * 9000);
    const quoteReference = `ISG-Q-${y}${m}${d}-${suffix}`;

    return NextResponse.json(
      {
        quoteReference,
        submittedAt: now.toISOString(),
        customer: {
          fullName,
          companyName,
          phone,
          email,
          deliveryLocation,
          projectType,
          neededByDate,
          notes,
        },
        items: verifiedItems,
        customItems: validCustomItems,
        totals: {
          subtotalRwf,
          totalSavingsRwf,
          estimatedTotalRwf,
        },
      },
      { status: 201 },
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload. Please verify your entries and try again." },
      { status: 400 },
    );
  }
}
