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

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-white/60">
          Popular:
        </span>
        {QUICK_SEARCH_TAGS.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => router.push(`/catalog?q=${encodeURIComponent(tag)}`)}
            className="min-h-9 border border-white/25 px-3 text-xs font-semibold uppercase tracking-wide text-white/85 hover:border-brand hover:bg-brand hover:text-white transition-colors cursor-pointer"
          >
            {tag}
          </button>
        ))}
      </div>
    </div>
  );
}
