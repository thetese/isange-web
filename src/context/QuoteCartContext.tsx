"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { calculateLinePricing, PRODUCT_BY_ID, type Product } from "@/data/products";

const STORAGE_KEY = "isange_quote_cart_v1";

export interface QuoteCartEntry {
  productId: string;
  quantity: number;
}

export interface ResolvedQuoteItem {
  product: Product;
  quantity: number;
  unitPrice: number;
  discountPercent: number;
  effectiveUnitPrice: number;
  lineSubtotal: number;
  lineSavings: number;
  lineTotal: number;
  bulkApplied: boolean;
}

interface QuoteCartContextValue {
  items: QuoteCartEntry[];
  resolvedItems: ResolvedQuoteItem[];
  totalUnits: number;
  distinctItems: number;
  subtotalRwf: number;
  totalSavingsRwf: number;
  estimatedTotalRwf: number;
  isDrawerOpen: boolean;
  toastMessage: string | null;
  isHydrated: boolean;
  addItem: (productId: string, quantity?: number) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
  openDrawer: () => void;
  closeDrawer: () => void;
  dismissToast: () => void;
  buildCartWhatsAppMessage: (customerNote?: string) => string;
}

const QuoteCartContext = createContext<QuoteCartContextValue | null>(null);

export function QuoteCartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<QuoteCartEntry[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as unknown;
        if (Array.isArray(parsed)) {
          const validEntries = parsed.filter(
            (entry): entry is QuoteCartEntry =>
              typeof entry === "object" &&
              entry !== null &&
              typeof (entry as QuoteCartEntry).productId === "string" &&
              typeof (entry as QuoteCartEntry).quantity === "number" &&
              (entry as QuoteCartEntry).quantity > 0 &&
              PRODUCT_BY_ID.has((entry as QuoteCartEntry).productId),
          );
          setItems(validEntries);
        }
      }
    } catch {
      // Ignore storage access errors in private browsing or restricted contexts
    } finally {
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore quota or privacy mode errors
    }
  }, [items, isHydrated]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3400);
  }, []);

  const addItem = useCallback(
    (productId: string, quantity = 1) => {
      const product = PRODUCT_BY_ID.get(productId);
      if (!product) return;
      const safeAdd = Math.max(1, Math.floor(quantity));

      setItems((prev) => {
        const existingIndex = prev.findIndex((entry) => entry.productId === productId);
        if (existingIndex === -1) {
          return [...prev, { productId, quantity: safeAdd }];
        }
        return prev.map((entry, idx) =>
          idx === existingIndex ? { ...entry, quantity: entry.quantity + safeAdd } : entry,
        );
      });

      showToast(`Added ${safeAdd} × ${product.name} to Quote List`);
    },
    [showToast],
  );

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    const safeQty = Math.floor(quantity);
    if (safeQty <= 0) {
      setItems((prev) => prev.filter((entry) => entry.productId !== productId));
      return;
    }
    setItems((prev) =>
      prev.map((entry) => (entry.productId === productId ? { ...entry, quantity: safeQty } : entry)),
    );
  }, []);

  const removeItem = useCallback((productId: string) => {
    setItems((prev) => prev.filter((entry) => entry.productId !== productId));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);
  const dismissToast = useCallback(() => setToastMessage(null), []);

  const { resolvedItems, totalUnits, distinctItems, subtotalRwf, totalSavingsRwf, estimatedTotalRwf } =
    useMemo(() => {
      const resolved: ResolvedQuoteItem[] = [];
      let units = 0;
      let subtotal = 0;
      let savings = 0;
      let total = 0;

      for (const entry of items) {
        const product = PRODUCT_BY_ID.get(entry.productId);
        if (!product) continue;
        const pricing = calculateLinePricing(product, entry.quantity);
        resolved.push({
          product,
          quantity: entry.quantity,
          ...pricing,
        });
        units += entry.quantity;
        subtotal += pricing.lineSubtotal;
        savings += pricing.lineSavings;
        total += pricing.lineTotal;
      }

      return {
        resolvedItems: resolved,
        totalUnits: units,
        distinctItems: resolved.length,
        subtotalRwf: subtotal,
        totalSavingsRwf: savings,
        estimatedTotalRwf: total,
      };
    }, [items]);

  const buildCartWhatsAppMessage = useCallback(
    (customerNote?: string) => {
      if (resolvedItems.length === 0) {
        return "Hello Isange Hardware, I would like to request a quote for building & hardware supplies.";
      }

      const lines = resolvedItems.map(
        (item, idx) =>
          `${idx + 1}. ${item.product.name} [${item.product.sku}] — ${item.quantity} × ${item.product.unit}`,
      );

      const header = "Hello Isange Hardware (Gisozi, Kigali), please send an itemised proforma quote for:";
      const noteLine = customerNote?.trim() ? `\n\nNotes: ${customerNote.trim()}` : "";

      return `${header}\n\n${lines.join("\n")}${noteLine}`;
    },
    [resolvedItems],
  );

  const value = useMemo<QuoteCartContextValue>(
    () => ({
      items,
      resolvedItems,
      totalUnits,
      distinctItems,
      subtotalRwf,
      totalSavingsRwf,
      estimatedTotalRwf,
      isDrawerOpen,
      toastMessage,
      isHydrated,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      openDrawer,
      closeDrawer,
      dismissToast,
      buildCartWhatsAppMessage,
    }),
    [
      items,
      resolvedItems,
      totalUnits,
      distinctItems,
      subtotalRwf,
      totalSavingsRwf,
      estimatedTotalRwf,
      isDrawerOpen,
      toastMessage,
      isHydrated,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      openDrawer,
      closeDrawer,
      dismissToast,
      buildCartWhatsAppMessage,
    ],
  );

  return <QuoteCartContext.Provider value={value}>{children}</QuoteCartContext.Provider>;
}

export function useQuoteCart(): QuoteCartContextValue {
  const ctx = useContext(QuoteCartContext);
  if (!ctx) {
    throw new Error("useQuoteCart must be used within QuoteCartProvider");
  }
  return ctx;
}
