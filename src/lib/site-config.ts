export const SITE_CONFIG = {
  name: "Isange Hardware",
  legalName: "Isange Hardware Ltd",
  tagline: "Industrial Hardware, Building Materials & Contractor Supply",
  location: "Gisozi, Gasabo District, Kigali, Rwanda",
  landmark: "Gisozi Hardware Zone • KG 14 Ave (Near ULK)",
  // Update phoneDisplay and whatsappNumber to your live store line before launch
  phoneDisplay: "+250 788 000 000",
  phoneHref: "tel:+250788000000",
  whatsappNumber: "250788000000",
  email: "sales@isangehardware.rw",
  hoursWeekday: "Mon – Sat: 7:30 AM – 6:30 PM",
  hoursSunday: "Sun: Closed (Emergency Site Dispatch by Call)",
  deliveryNote: "Same-day delivery across Kigali • Upcountry truck dispatch available",
} as const;

export function formatRWF(amount: number): string {
  return `RWF ${Math.round(amount).toLocaleString("en-US")}`;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
