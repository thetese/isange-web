"use client";

import React, { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Search, X } from "lucide-react";
import { Spinner } from "@/components/ui/Spinner";

interface SearchBarProps {
  size?: "md" | "lg";
  variant?: "light" | "dark";
  className?: string;
}

export function SearchBar({ size = "md", variant = "dark", className = "" }: SearchBarProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [isPending, startTransition] = useTransition();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = query.trim();
    startTransition(() => {
      if (trimmed) {
        router.push(`/catalog?q=${encodeURIComponent(trimmed)}`);
      } else {
        router.push("/catalog");
      }
    });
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
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search cement, rebar, Makita, SKU…"
            aria-label="Search hardware catalog"
            className="h-12 w-full min-w-0 bg-transparent pl-10 pr-8 text-sm text-ink placeholder:text-muted/75 focus:outline-none sm:text-[15px]"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-1.5 flex h-7 w-7 cursor-pointer items-center justify-center rounded text-muted transition-colors hover:bg-concrete hover:text-ink"
            >
              <X className="h-4 w-4" />
            </button>
          ) : null}
        </div>
        <button
          type="submit"
          aria-label="Search"
          disabled={isPending}
          className="inline-flex h-12 shrink-0 cursor-pointer items-center gap-2 bg-brand px-5 font-display text-sm font-semibold text-white transition-colors hover:bg-brand-dark disabled:opacity-75 sm:px-6"
        >
          {isPending ? <Spinner size="xs" label="Searching" /> : null}
          <span>{isPending ? "Searching..." : "Search"}</span>
        </button>
      </form>
    );
  }

  const surfaceClass =
    variant === "light"
      ? "border-line bg-paper hover:border-line-strong focus-within:border-ink focus-within:bg-white focus-within:ring-2 focus-within:ring-ink/10"
      : "border-white/25 bg-white/10 focus-within:border-white";

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      className={`relative flex h-10 w-full items-center rounded-md border transition-all ${surfaceClass} ${className}`.trim()}
    >
      <Search className="pointer-events-none absolute left-3 h-4 w-4 text-muted" />
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search cement, rebar, SKU…"
        aria-label="Search hardware catalog"
        className={`h-full w-full min-w-0 bg-transparent pl-9 ${query ? "pr-16" : "pr-10"} text-sm focus:outline-none ${
          variant === "light"
            ? "text-ink placeholder:text-muted/75"
            : "text-white placeholder:text-white/60"
        }`}
      />
      {query ? (
        <button
          type="button"
          onClick={() => setQuery("")}
          aria-label="Clear search"
          className={`absolute right-9 flex h-6 w-6 cursor-pointer items-center justify-center rounded transition-colors ${
            variant === "light"
              ? "text-muted hover:bg-concrete hover:text-ink"
              : "text-white/65 hover:bg-white/10 hover:text-white"
          }`}
        >
          <X className="h-3.5 w-3.5" />
        </button>
      ) : null}
      <button
        type="submit"
        aria-label="Search"
        disabled={isPending}
        className="absolute right-1.5 flex h-7 w-7 cursor-pointer items-center justify-center rounded bg-white text-ink ring-1 ring-line transition-colors hover:bg-ink hover:text-white hover:ring-ink disabled:opacity-75"
      >
        {isPending ? <Spinner size="xs" label="Searching" /> : <ArrowRight className="h-3.5 w-3.5" />}
      </button>
    </form>
  );
}
