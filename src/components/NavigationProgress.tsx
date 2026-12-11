"use client";

import React, { useEffect, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";

/**
 * Thin top red navigation progress bar that starts immediately on internal
 * link clicks and clears as soon as the destination route commits.
 */
export function NavigationProgress() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [navigating, setNavigating] = useState(false);

  // Route settled: stop the bar.
  useEffect(() => {
    setNavigating(false);
  }, [pathname, searchParams]);

  // Listen for internal anchor clicks to start instant navigation feedback.
  useEffect(() => {
    let fallbackTimer: number | null = null;

    function handleClick(event: MouseEvent) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      if (anchor.target === "_blank" || anchor.hasAttribute("download")) return;

      const rawHref = anchor.getAttribute("href");
      if (!rawHref || rawHref.startsWith("#") || rawHref.startsWith("mailto:") || rawHref.startsWith("tel:")) {
        return;
      }

      try {
        const nextUrl = new URL(anchor.href, window.location.href);
        if (nextUrl.origin !== window.location.origin) return;
        const sameDestination =
          nextUrl.pathname === window.location.pathname &&
          nextUrl.search === window.location.search;
        if (sameDestination) return;

        setNavigating(true);
        if (fallbackTimer !== null) window.clearTimeout(fallbackTimer);
        fallbackTimer = window.setTimeout(() => setNavigating(false), 6000);
      } catch {
        // Ignore malformed URLs
      }
    }

    document.addEventListener("click", handleClick, true);
    return () => {
      document.removeEventListener("click", handleClick, true);
      if (fallbackTimer !== null) window.clearTimeout(fallbackTimer);
    };
  }, []);

  if (!navigating) return null;

  return (
    <div
      role="progressbar"
      aria-label="Loading page"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2.5px] bg-brand/20 print:hidden"
    >
      <div className="h-full w-full origin-left bg-brand animate-nav-progress" />
    </div>
  );
}
