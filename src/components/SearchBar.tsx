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

  const heightClass = size === "lg" ? "h-14" : "h-11";
  const borderClass =
    variant === "light"
      ? "border-2 border-ink focus:border-brand"
      : "border-2 border-white focus:border-brand";

  return (
    <form role="search" onSubmit={handleSubmit} className={`flex w-full ${className}`.trim()}>
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search cement, rebar, Makita, PPR pipes, SKU..."
        aria-label="Search hardware catalog"
        className={`${heightClass} w-full min-w-0 ${borderClass} bg-white px-4 text-base text-ink placeholder:text-muted focus:outline-none`}
      />
      {size === "lg" ? (
        <button
          type="submit"
          aria-label="Search"
          className="btn btn-primary h-14 px-6 shrink-0"
        >
          <Search className="h-5 w-5" />
          <span className="hidden sm:inline">Search</span>
        </button>
      ) : (
        <button
          type="submit"
          aria-label="Search"
          className="flex h-11 w-11 shrink-0 items-center justify-center bg-brand text-white hover:bg-brand-dark transition-colors cursor-pointer"
        >
          <Search className="h-5 w-5" />
        </button>
      )}
    </form>
  );
}
