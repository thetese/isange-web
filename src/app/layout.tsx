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

export const metadata: Metadata = {
  title: {
    default: "Isange Hardware | Industrial Hardware & Building Supplies — Kigali, Rwanda",
    template: "%s | Isange Hardware — Kigali, Rwanda",
  },
  description:
    "Isange Hardware Ltd in Gisozi, Kigali supplies construction cement, deformed steel rebar, power tools, PPR plumbing, electrical cables, paints, and bulk contractor BOQ quotes across Rwanda.",
  keywords: [
    "Isange Hardware",
    "hardware store Kigali",
    "building materials Rwanda",
    "Gisozi hardware",
    "cement rebar Kigali",
    "contractor quote Rwanda",
    "power tools Kigali",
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
      <body className="min-h-screen flex flex-col bg-white text-ink font-sans overflow-x-hidden pb-16 md:pb-0 print:pb-0">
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
