import React, { Suspense } from "react";
import type { Metadata, Viewport } from "next";
import { Archivo, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { QuoteCartProvider } from "@/context/QuoteCartContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileActionBar } from "@/components/MobileActionBar";
import { NavigationProgress } from "@/components/NavigationProgress";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { QuoteDrawer } from "@/components/QuoteDrawer";
import { Toast } from "@/components/Toast";
import { SITE_CONFIG } from "@/lib/site-config";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-archivo",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#001e56",
};

const DEFAULT_TITLE = "Isange Hardware | Industrial Hardware & Building Supplies — Kigali, Rwanda";
const DEFAULT_DESCRIPTION =
  "Isange Hardware Ltd in Gisozi, Kigali supplies construction cement, deformed steel rebar, power tools, PPR plumbing, electrical cables, paints, and bulk contractor BOQ quotes across Rwanda.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  verification: {
    google: "U_IWuLai7AjQc7Gdlxce1Z1KNsrwFNXQz1Q4joGreC4",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", type: "image/x-icon", sizes: "256x256" },
      { url: "/icon.png", type: "image/png", sizes: "256x256" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/icon.png", type: "image/png", sizes: "256x256" }],
  },
  title: {
    default: DEFAULT_TITLE,
    template: "%s | Isange Hardware — Kigali, Rwanda",
  },
  description: DEFAULT_DESCRIPTION,
  keywords: [
    "Isange Hardware",
    "Isange Hardware Ltd",
    "hardware store Kigali",
    "building materials Rwanda",
    "Gisozi hardware",
    "cement rebar Kigali",
    "contractor quote Rwanda",
    "power tools Kigali",
    "quincaillerie Kigali",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_RW",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.legalName,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [
      {
        url: SITE_CONFIG.ogImage,
        alt: "Isange Hardware Ltd — Gisozi Building Materials & Hardware Supply, Kigali",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [SITE_CONFIG.ogImage],
  },
};

const hardwareStoreJsonLd = {
  "@context": "https://schema.org",
  "@type": "HardwareStore",
  "@id": `${SITE_CONFIG.url}/#store`,
  name: SITE_CONFIG.legalName,
  alternateName: SITE_CONFIG.name,
  description: DEFAULT_DESCRIPTION,
  url: SITE_CONFIG.url,
  logo: `${SITE_CONFIG.url}/images/isange-logo.png`,
  image: `${SITE_CONFIG.url}${SITE_CONFIG.ogImage}`,
  telephone: SITE_CONFIG.phoneDisplay,
  email: SITE_CONFIG.email,
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "KG 667 St, Gisozi",
    addressLocality: "Kigali",
    addressRegion: "Gasabo",
    addressCountry: "RW",
  },
  areaServed: [
    { "@type": "City", name: "Kigali" },
    { "@type": "Country", name: "Rwanda" },
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "07:30",
      closes: "18:30",
    },
  ],
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: SITE_CONFIG.phoneDisplay,
      email: SITE_CONFIG.email,
      contactType: "sales",
      areaServed: "RW",
      availableLanguage: ["en", "fr", "rw"],
    },
    {
      "@type": "ContactPoint",
      telephone: SITE_CONFIG.secondaryPhoneDisplay,
      contactType: "customer service",
      areaServed: "RW",
      availableLanguage: ["en", "fr", "rw"],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-white text-ink font-sans overflow-x-hidden pb-24 md:pb-0 print:pb-0">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(hardwareStoreJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <QuoteCartProvider>
          <Suspense fallback={null}>
            <NavigationProgress />
          </Suspense>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <MobileActionBar />
          <WhatsAppFab />
          <QuoteDrawer />
          <Toast />
        </QuoteCartProvider>
      </body>
    </html>
  );
}
