"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

interface SearchBarProps {
  size?: "md" | "lg";
  variant?: "light" | "dark";
  className?: string;
}

export function SearchBar({ size = "md", variant = "dark", className = "" }: SearchBarProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      router.push(`/catalog?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/catalog");
    }
  }

  if (size === "lg") {
    return (
      <form
        role="search"
        onSubmit={handleSubmit}
        className={`flex w-full overflow-hidden rounded-md bg-white shadow-card-hover ring-1 ring-black/15 focus-within:ring-2 focus-within:ring-brand ${className}`.trim()}
      >
        <div className="relative flex flex-1 items-center">
          <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search cement, rebar, Makita, PPR pipes, SKU..."
            aria-label="Search hardware catalog"
            className="h-12 w-full min-w-0 bg-transparent pl-10 pr-3 text-sm text-ink placeholder:text-muted/75 focus:outline-none sm:text-[15px]"
          />
        </div>
        <button
          type="submit"
          aria-label="Search"
          className="inline-flex h-12 shrink-0 cursor-pointer items-center gap-2 bg-brand px-5 font-display text-sm font-semibold text-white transition-colors hover:bg-brand-dark sm:px-6"
        >
          <span>Search</span>
        </button>
      </form>
    );
  }

  const borderClass =
    variant === "light"
      ? "border-line-strong bg-paper focus-within:border-ink focus-within:bg-white"
      : "border-white/25 bg-white/10 focus-within:border-white";

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      className={`flex h-10 w-full overflow-hidden rounded-md border transition-colors ${borderClass} ${className}`.trim()}
    >
      <div className="relative flex flex-1 items-center">
        <Search className="pointer-events-none absolute left-3 h-4 w-4 text-muted" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products, SKU..."
          aria-label="Search hardware catalog"
          className={`h-full w-full min-w-0 bg-transparent pl-9 pr-2 text-sm focus:outline-none ${
            variant === "light" ? "text-ink placeholder:text-muted/75" : "text-white placeholder:text-white/60"
          }`}
        />
      </div>
      <button
        type="submit"
        aria-label="Search"
        className="flex h-full w-10 shrink-0 cursor-pointer items-center justify-center border-l border-line bg-white text-ink transition-colors hover:bg-ink hover:text-white"
      >
        <Search className="h-4 w-4" />
      </button>
    </form>
  );
}
