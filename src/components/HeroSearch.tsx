"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { SearchBar } from "@/components/SearchBar";

const QUICK_SEARCH_TAGS = [
  "Cement",
  "Rebar",
  "Hammer Drill",
  "PPR Pipe",
  "Circuit Breaker",
  "Roofing",
];

export function HeroSearch() {
  const router = useRouter();

  return (
    <div className="w-full max-w-xl">
      <SearchBar size="lg" />

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <span className="mr-1 font-mono text-[11px] uppercase tracking-wider text-white/65">
          Quick search:
        </span>
        {QUICK_SEARCH_TAGS.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => router.push(`/catalog?q=${encodeURIComponent(tag)}`)}
            className="inline-flex h-7 cursor-pointer items-center rounded border border-white/25 bg-navy/55 px-2.5 text-xs font-medium text-white/90 transition-colors hover:border-white hover:bg-white hover:text-ink"
          >
            {tag}
          </button>
        ))}
      </div>
    </div>
  );
}
