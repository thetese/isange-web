"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { Check, Plus, Search, X } from "lucide-react";
import { CATEGORIES, type CategorySlug, PRODUCTS } from "@/data/products";
import { useQuoteCart } from "@/context/QuoteCartContext";

const QUICK_STARTER_SLUGS = [
  "cimerwa-portland-cement-32-5r-50kg",
  "deformed-steel-rebar-y12-12m",
  "square-hollow-section-steel-tube-40x40x2mm-6m",
  "ppr-pressure-pipe-pn20-25mm-4m",
] as const;

export function QuoteCatalogPicker() {
  const { items, addItem } = useQuoteCart();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategorySlug | "all">("all");
  const [qtyById, setQtyById] = useState<Record<string, string>>({});
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const inQuoteMap = useMemo(() => {
    const map = new Map<string, number>();
    for (const item of items) {
      map.set(item.productId, item.quantity);
    }
    return map;
  }, [items]);

  const starterProducts = useMemo(
    () =>
      QUICK_STARTER_SLUGS.map((slug) => PRODUCTS.find((p) => p.slug === slug)).filter(
        (p): p is (typeof PRODUCTS)[number] => Boolean(p),
      ),
    [],
  );

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q && category === "all") return [];

    return PRODUCTS.filter((product) => {
      if (category !== "all" && product.category !== category) return false;
      if (!q) return true;
      return (
        product.name.toLowerCase().includes(q) ||
        product.sku.toLowerCase().includes(q) ||
        product.brand.toLowerCase().includes(q) ||
        product.shortDescription.toLowerCase().includes(q) ||
        product.specs.some(
          (spec) => spec.label.toLowerCase().includes(q) || spec.value.toLowerCase().includes(q),
        )
      );
    }).slice(0, 8);
  }, [query, category]);

  function handleAdd(productId: string) {
    const raw = qtyById[productId];
    const parsed = Number.parseInt(raw ?? "1", 10);
    const safeQty = Number.isNaN(parsed) || parsed < 1 ? 1 : Math.min(parsed, 99_999);
    addItem(productId, safeQty);
    setJustAddedId(productId);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === productId ? null : curr));
    }, 1200);
  }

  const showingResults = query.trim().length > 0 || category !== "all";

  return (
    <div className="rounded-md border border-line bg-paper p-3.5 sm:p-4">
      <div className="flex flex-col gap-2 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Quick-add item or SKU…"
            aria-label="Quick add catalog item to quote"
            className="input h-10 bg-white pl-9 pr-8 text-sm"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear quick-add search"
              className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer rounded p-1 text-muted hover:text-ink"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          ) : null}
        </div>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value as CategorySlug | "all")}
          aria-label="Filter quick-add by department"
          className="input h-10 bg-white text-sm sm:w-48"
        >
          <option value="all">All Departments</option>
          {CATEGORIES.map((cat) => (
            <option key={cat.slug} value={cat.slug}>
              {cat.shortLabel}
            </option>
          ))}
        </select>
      </div>

      {showingResults ? (
        <div className="mt-3">
          {searchResults.length > 0 ? (
            <ul className="divide-y divide-line overflow-hidden rounded-md border border-line bg-white">
              {searchResults.map((product) => {
                const inQty = inQuoteMap.get(product.id) ?? 0;
                const inputQty = qtyById[product.id] ?? "1";
                const added = justAddedId === product.id;

                return (
                  <li
                    key={product.id}
                    className="flex flex-col gap-2.5 px-3 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-3"
                  >
                    <div className="flex min-w-0 flex-1 items-center gap-3">
                      <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded border border-line bg-concrete">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          sizes="44px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="line-clamp-2 text-sm font-semibold leading-snug text-ink">
                          {product.name}
                        </p>
                        <p className="mt-0.5 truncate font-mono text-[11px] text-muted">
                          {product.sku} · per {product.unit}
                          {inQty > 0 ? (
                            <span className="ml-2 font-semibold text-emerald-700">
                              ({inQty} in list)
                            </span>
                          ) : null}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center justify-end gap-2 pl-14 sm:pl-0">
                      <input
                        type="number"
                        min={1}
                        max={99999}
                        value={inputQty}
                        onChange={(e) =>
                          setQtyById((prev) => ({ ...prev, [product.id]: e.target.value }))
                        }
                        aria-label={`Quantity for ${product.name}`}
                        className="no-spinner h-9 w-16 rounded border border-line-strong bg-white px-2 text-center font-mono text-xs font-bold tabular-nums text-ink focus:border-ink focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => handleAdd(product.id)}
                        className={`btn btn-sm h-9 px-3.5 ${added ? "bg-emerald-700 text-white" : "btn-dark"}`}
                      >
                        {added ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                        <span>{added ? "Added" : "Add"}</span>
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="rounded-md border border-dashed border-line-strong bg-white px-3 py-4 text-center text-xs text-muted">
              No catalog items match &ldquo;{query}&rdquo;. You can add it below under Custom BOQ
              lines and we will still quote it.
            </p>
          )}
        </div>
      ) : items.length === 0 ? (
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <span className="mr-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-muted">
            Common site items:
          </span>
          {starterProducts.map((product) => (
            <button
              key={product.id}
              type="button"
              onClick={() => addItem(product.id, product.bulkMinQty > 1 ? product.bulkMinQty : 1)}
              className="inline-flex cursor-pointer items-center gap-1 rounded border border-line bg-white px-2.5 py-1 text-xs font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white"
            >
              <Plus className="h-3 w-3" />
              {product.name.split("(")[0].trim()}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
