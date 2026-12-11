"use client";

import React, { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Filter, RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";
import { CATEGORIES, type CategorySlug, getCategoryBySlug, PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { Spinner } from "@/components/ui/Spinner";

type StockFilter = "all" | "in-stock";
type SortOption = "featured" | "name-asc" | "brand-asc";

const ALL_BRANDS = Array.from(new Set(PRODUCTS.map((p) => p.brand))).sort((a, b) =>
  a.localeCompare(b),
);

const VALID_CATEGORY_SLUGS = new Set<string>(CATEGORIES.map((c) => c.slug));
const VALID_SORTS = new Set<string>(["featured", "name-asc", "brand-asc"]);

interface CatalogState {
  category: CategorySlug | "all";
  query: string;
  filter: StockFilter;
  brand: string;
  sort: SortOption;
}

function parseParams(params: URLSearchParams): CatalogState {
  const rawCategory = params.get("category") ?? "all";
  const rawBrand = params.get("brand") ?? "all";
  const rawSort = params.get("sort") ?? "featured";
  return {
    category: VALID_CATEGORY_SLUGS.has(rawCategory) ? (rawCategory as CategorySlug) : "all",
    query: params.get("q") ?? "",
    filter: params.get("filter") === "in-stock" ? "in-stock" : "all",
    brand: ALL_BRANDS.includes(rawBrand) ? rawBrand : "all",
    sort: VALID_SORTS.has(rawSort) ? (rawSort as SortOption) : "featured",
  };
}

function buildQueryString(state: CatalogState): string {
  const params = new URLSearchParams();
  if (state.category !== "all") params.set("category", state.category);
  if (state.query.trim()) params.set("q", state.query.trim());
  if (state.filter !== "all") params.set("filter", state.filter);
  if (state.brand !== "all") params.set("brand", state.brand);
  if (state.sort !== "featured") params.set("sort", state.sort);
  return params.toString();
}

export function CatalogClient() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initial = parseParams(new URLSearchParams(searchParams.toString()));

  const [searchInput, setSearchInput] = useState(initial.query);
  const [selectedCategory, setSelectedCategory] = useState<CategorySlug | "all">(initial.category);
  const [selectedBrand, setSelectedBrand] = useState<string>(initial.brand);
  const [stockFilter, setStockFilter] = useState<StockFilter>(initial.filter);
  const [sortBy, setSortBy] = useState<SortOption>(initial.sort);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const deferredSearch = useDeferredValue(searchInput);
  const isFiltering = searchInput !== deferredSearch;

  // Query string most recently written by this component. Lets us tell our own
  // URL updates apart from external navigation (header search, mega menu, footer links).
  const lastWrittenQs = useRef<string>(buildQueryString(initial));
  const searchParamsKey = searchParams.toString();

  useEffect(() => {
    const incoming = new URLSearchParams(searchParamsKey);
    const normalized = buildQueryString(parseParams(incoming));
    if (normalized === lastWrittenQs.current) return;
    const next = parseParams(incoming);
    lastWrittenQs.current = normalized;
    setSearchInput(next.query);
    setSelectedCategory(next.category);
    setSelectedBrand(next.brand);
    setStockFilter(next.filter);
    setSortBy(next.sort);
  }, [searchParamsKey]);

  function commit(patch: Partial<CatalogState>) {
    const next: CatalogState = {
      category: selectedCategory,
      query: searchInput,
      filter: stockFilter,
      brand: selectedBrand,
      sort: sortBy,
      ...patch,
    };
    const qs = buildQueryString(next);
    lastWrittenQs.current = qs;
    router.replace(qs ? `/catalog?${qs}` : "/catalog", { scroll: false });
  }

  // Brands available within the active department (keeps the brand list relevant).
  const brandsInScope = useMemo(() => {
    if (selectedCategory === "all") return ALL_BRANDS;
    return Array.from(
      new Set(PRODUCTS.filter((p) => p.category === selectedCategory).map((p) => p.brand)),
    ).sort((a, b) => a.localeCompare(b));
  }, [selectedCategory]);

  function handleCategoryChange(nextCategory: CategorySlug | "all") {
    setSelectedCategory(nextCategory);
    // Drop a brand filter that has no products in the newly selected department.
    const brandStillValid =
      selectedBrand === "all" ||
      nextCategory === "all" ||
      PRODUCTS.some((p) => p.category === nextCategory && p.brand === selectedBrand);
    const nextBrand = brandStillValid ? selectedBrand : "all";
    setSelectedBrand(nextBrand);
    commit({ category: nextCategory, brand: nextBrand });
  }

  function handleStockFilterChange(nextFilter: StockFilter) {
    setStockFilter(nextFilter);
    commit({ filter: nextFilter });
  }

  function handleBrandChange(nextBrand: string) {
    setSelectedBrand(nextBrand);
    commit({ brand: nextBrand });
  }

  function handleSortChange(nextSort: SortOption) {
    setSortBy(nextSort);
    commit({ sort: nextSort });
  }

  function handleResetAll() {
    setSearchInput("");
    setSelectedCategory("all");
    setSelectedBrand("all");
    setStockFilter("all");
    setSortBy("featured");
    lastWrittenQs.current = "";
    router.replace("/catalog", { scroll: false });
  }

  const activeCategory =
    selectedCategory !== "all" ? getCategoryBySlug(selectedCategory) : undefined;

  const filteredProducts = useMemo(() => {
    const q = deferredSearch.trim().toLowerCase();

    const matches = PRODUCTS.filter((product) => {
      if (selectedCategory !== "all" && product.category !== selectedCategory) {
        return false;
      }
      if (selectedBrand !== "all" && product.brand !== selectedBrand) {
        return false;
      }
      if (stockFilter === "in-stock" && product.stockStatus !== "In Stock") {
        return false;
      }
      if (!q) return true;

      return (
        product.name.toLowerCase().includes(q) ||
        product.brand.toLowerCase().includes(q) ||
        product.sku.toLowerCase().includes(q) ||
        product.shortDescription.toLowerCase().includes(q) ||
        product.specs.some(
          (spec) =>
            spec.label.toLowerCase().includes(q) || spec.value.toLowerCase().includes(q),
        )
      );
    });

    return matches.toSorted((a, b) => {
      if (sortBy === "name-asc") return a.name.localeCompare(b.name);
      if (sortBy === "brand-asc") return a.brand.localeCompare(b.brand);
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return a.sku.localeCompare(b.sku);
    });
  }, [deferredSearch, selectedCategory, selectedBrand, stockFilter, sortBy]);

  const hasActiveFilters =
    searchInput.trim() !== "" ||
    selectedCategory !== "all" ||
    selectedBrand !== "all" ||
    stockFilter !== "all" ||
    sortBy !== "featured";

  const hasSecondaryFilters =
    selectedBrand !== "all" || stockFilter !== "all" || sortBy !== "featured";

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Department Tabs */}
      <div className="-mx-4 flex gap-2 overflow-x-auto scrollbar-none snap-x border-b border-line px-4 pb-4 [mask-image:linear-gradient(to_right,black_88%,transparent)] sm:mx-0 sm:flex-wrap sm:px-0 sm:[mask-image:none]">
        <button
          type="button"
          onClick={() => handleCategoryChange("all")}
          aria-pressed={selectedCategory === "all"}
          className={`inline-flex h-9 shrink-0 snap-start cursor-pointer items-center rounded-md border px-3.5 font-display text-sm font-semibold transition-colors ${
            selectedCategory === "all"
              ? "border-ink bg-ink text-white"
              : "border-line bg-white text-ink hover:border-ink/50"
          }`}
        >
          All Departments
        </button>

        {CATEGORIES.map((category) => {
          const isActive = selectedCategory === category.slug;
          return (
            <button
              key={category.slug}
              type="button"
              onClick={() => handleCategoryChange(category.slug)}
              aria-pressed={isActive}
              className={`inline-flex h-9 shrink-0 snap-start cursor-pointer items-center rounded-md border px-3.5 font-display text-sm font-semibold transition-colors ${
                isActive
                  ? "border-ink bg-ink text-white"
                  : "border-line bg-white text-ink hover:border-ink/50"
              }`}
            >
              {category.shortLabel}
            </button>
          );
        })}
      </div>

      {/* Filter Bar */}
      <div className="mt-4 rounded-lg border border-line bg-white p-3.5 shadow-subtle">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12 md:items-center">
          <div className="flex gap-2 md:col-span-4">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                type="search"
                value={searchInput}
                onChange={(e) => {
                  const val = e.target.value;
                  setSearchInput(val);
                  commit({ query: val });
                }}
                placeholder="Search items, SKU…"
                aria-label="Filter catalog products"
                className={`input pl-9 ${searchInput ? "pr-9" : "pr-3"}`}
              />
              {searchInput ? (
                <button
                  type="button"
                  onClick={() => {
                    setSearchInput("");
                    commit({ query: "" });
                  }}
                  aria-label="Clear search text"
                  className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded text-muted hover:bg-concrete hover:text-ink"
                >
                  <X className="h-4 w-4" />
                </button>
              ) : null}
            </div>

            <button
              type="button"
              onClick={() => setFiltersOpen((prev) => !prev)}
              aria-expanded={filtersOpen}
              className="btn btn-outline h-11 shrink-0 px-3.5 md:hidden"
            >
              <SlidersHorizontal className="h-4 w-4" />
              <span>Filters</span>
              {hasSecondaryFilters ? <span className="h-2 w-2 rounded-full bg-brand" /> : null}
            </button>
          </div>

          <div
            className={`${
              filtersOpen ? "grid" : "hidden"
            } grid-cols-1 gap-3 md:col-span-8 md:grid md:grid-cols-8`}
          >
            <div className="md:col-span-3">
              <label htmlFor="brand-filter" className="sr-only">
                Filter by brand
              </label>
              <select
                id="brand-filter"
                value={selectedBrand}
                onChange={(e) => handleBrandChange(e.target.value)}
                className="input"
              >
                <option value="all">All Brands</option>
                {brandsInScope.map((brand) => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <div className="flex h-11 overflow-hidden rounded-md border border-line-strong bg-paper p-0.5">
                {(
                  [
                    { id: "all", label: "All" },
                    { id: "in-stock", label: "In Stock" },
                  ] as const
                ).map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => handleStockFilterChange(option.id)}
                    aria-pressed={stockFilter === option.id}
                    className={`flex h-full flex-1 cursor-pointer items-center justify-center rounded font-display text-xs font-semibold transition-colors sm:text-sm ${
                      stockFilter === option.id
                        ? "bg-ink text-white"
                        : "text-muted hover:text-ink"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="md:col-span-3">
              <label htmlFor="sort-select" className="sr-only">
                Sort products
              </label>
              <div className="relative">
                <SlidersHorizontal className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                <select
                  id="sort-select"
                  value={sortBy}
                  onChange={(e) => handleSortChange(e.target.value as SortOption)}
                  className="input pl-9"
                >
                  <option value="featured">Featured First</option>
                  <option value="name-asc">Name: A to Z</option>
                  <option value="brand-asc">Brand: A to Z</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Category Banner with Trilingual Trade Terms */}
      {activeCategory ? (
        <div className="mt-5 rounded-lg border border-line border-l-4 border-l-brand bg-white p-5">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="font-display text-xl font-bold text-ink">{activeCategory.title}</h2>
            <div className="flex flex-wrap gap-2">
              <span className="chip">
                <span className="font-mono text-[10px] font-bold text-brand">FR</span>
                {activeCategory.tradeNames.fr}
              </span>
              <span className="chip">
                <span className="font-mono text-[10px] font-bold text-brand">RW</span>
                {activeCategory.tradeNames.rw}
              </span>
            </div>
          </div>
          <p className="mt-2 max-w-3xl text-sm text-muted">{activeCategory.description}</p>
        </div>
      ) : null}

      {/* Active Filter Chips / Reset Row */}
      {hasActiveFilters || isFiltering ? (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs" aria-live="polite">
            {isFiltering ? (
              <span className="inline-flex items-center gap-2 text-sm text-muted">
                <Spinner size="xs" className="text-brand" label="Filtering catalog" />
                <span>Updating results…</span>
              </span>
            ) : (
              <>
                {activeCategory ? (
                  <button
                    type="button"
                    onClick={() => handleCategoryChange("all")}
                    className="chip cursor-pointer transition-colors hover:border-ink"
                  >
                    <span>{activeCategory.shortLabel}</span>
                    <X className="h-3 w-3 text-muted" />
                  </button>
                ) : null}
                {deferredSearch.trim() ? (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchInput("");
                      commit({ query: "" });
                    }}
                    className="chip cursor-pointer transition-colors hover:border-ink"
                  >
                    <span>“{deferredSearch.trim()}”</span>
                    <X className="h-3 w-3 text-muted" />
                  </button>
                ) : null}
                {selectedBrand !== "all" ? (
                  <button
                    type="button"
                    onClick={() => handleBrandChange("all")}
                    className="chip cursor-pointer transition-colors hover:border-ink"
                  >
                    <span>{selectedBrand}</span>
                    <X className="h-3 w-3 text-muted" />
                  </button>
                ) : null}
                {stockFilter === "in-stock" ? (
                  <button
                    type="button"
                    onClick={() => handleStockFilterChange("all")}
                    className="chip cursor-pointer transition-colors hover:border-ink"
                  >
                    <span>In Stock only</span>
                    <X className="h-3 w-3 text-muted" />
                  </button>
                ) : null}
                {sortBy !== "featured" ? (
                  <button
                    type="button"
                    onClick={() => handleSortChange("featured")}
                    className="chip cursor-pointer transition-colors hover:border-ink"
                  >
                    <span>{sortBy === "name-asc" ? "Sort: Name A–Z" : "Sort: Brand A–Z"}</span>
                    <X className="h-3 w-3 text-muted" />
                  </button>
                ) : null}
              </>
            )}
          </div>

          {hasActiveFilters ? (
            <button type="button" onClick={handleResetAll} className="btn btn-outline btn-sm">
              <RotateCcw className="h-3.5 w-3.5" />
              Clear all filters
            </button>
          ) : null}
        </div>
      ) : null}

      {/* Grid or Empty State */}
      {filteredProducts.length > 0 ? (
        <div
          className={`mt-3 grid grid-cols-2 gap-3.5 transition-opacity duration-150 sm:gap-5 lg:grid-cols-4 ${
            isFiltering ? "opacity-70" : "opacity-100"
          }`}
        >
          {filteredProducts.map((product, idx) => (
            <ProductCard key={product.id} product={product} eager={idx < 8} />
          ))}
        </div>
      ) : (
        <div className="mt-3 rounded-lg border border-dashed border-line-strong bg-white px-6 py-16 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-md bg-concrete text-ink">
            <Filter className="h-5 w-5" />
          </div>
          <h3 className="mt-4 font-display text-xl font-bold text-ink">
            No matching hardware items found
          </h3>
          <p className="mx-auto mt-1.5 max-w-md text-sm text-muted">
            Try clearing your active filters, or request unlisted items directly through our
            contractor BOQ quote form.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2.5">
            <button type="button" onClick={handleResetAll} className="btn btn-dark">
              Reset All Filters
            </button>
            <Link href="/quote" className="btn btn-outline">
              Request an unlisted item
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
