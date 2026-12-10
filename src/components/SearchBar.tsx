"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Search } from "lucide-react";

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
        className={`group relative flex w-full items-center rounded-full bg-white p-1.5 shadow-[0_20px_50px_-20px_rgb(0_0_0/0.6)] ring-1 ring-white/20 transition-shadow focus-within:ring-4 focus-within:ring-brand/30 ${className}`.trim()}
      >
        <Search className="pointer-events-none ml-4 h-5 w-5 shrink-0 text-muted" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search cement, rebar, Makita, PPR pipes, SKU..."
          aria-label="Search hardware catalog"
          className="h-12 w-full min-w-0 bg-transparent px-3 text-base text-ink placeholder:text-muted/70 focus:outline-none"
        />
        <button type="submit" aria-label="Search" className="btn btn-primary h-12 shrink-0 px-5 sm:px-6">
          <span className="hidden sm:inline">Search</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </form>
    );
  }

  const surface =
    variant === "light"
      ? "bg-concrete/80 ring-line hover:bg-concrete focus-within:bg-white focus-within:ring-brand/40"
      : "bg-white/10 ring-white/15 focus-within:ring-white/40";

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      className={`relative flex h-11 w-full items-center rounded-full ring-1 transition-all ${surface} ${className}`.trim()}
    >
      <Search className="pointer-events-none absolute left-4 h-4 w-4 text-muted" />
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search products, brands, SKU..."
        aria-label="Search hardware catalog"
        className={`h-full w-full min-w-0 rounded-full bg-transparent pl-10 pr-11 text-sm focus:outline-none ${
          variant === "light" ? "text-ink placeholder:text-muted/80" : "text-white placeholder:text-white/60"
        }`}
      />
      <button
        type="submit"
        aria-label="Search"
        className="absolute right-1 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-ink text-white transition-colors hover:bg-brand"
      >
        <ArrowRight className="h-4 w-4" />
      </button>
    </form>
  );
}
