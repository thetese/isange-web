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

      <div className="mt-3.5 flex flex-wrap items-center gap-2">
        <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-white/55">
          Popular
        </span>
        {QUICK_SEARCH_TAGS.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => router.push(`/catalog?q=${encodeURIComponent(tag)}`)}
            className="inline-flex h-8 cursor-pointer items-center rounded-full bg-white/10 px-3 text-xs font-medium text-white/85 ring-1 ring-white/15 backdrop-blur-md transition-all hover:bg-white hover:text-ink"
          >
            {tag}
          </button>
        ))}
      </div>
    </div>
  );
}
