export const SITE_CONFIG = {
  name: "Isange Hardware",
  legalName: "Isange Hardware Ltd",
  url: "https://www.isangehardware.com",
  ogImage: "/images/shop-cement-delivery-truck.webp",
  tagline: "Industrial Hardware, Building Materials & Contractor Supply",
  location: "Gisozi, Gasabo District, Kigali, Rwanda",
  landmark: "Gisozi Hardware Zone • KG 667 St",
  phoneDisplay: "+250 791 961 509",
  phoneHref: "tel:+250791961509",
  secondaryPhoneDisplay: "+250 786 361 717",
  secondaryPhoneHref: "tel:+250786361717",
  whatsappNumber: "250791961509",
  email: "isangehardware@gmail.com",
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
