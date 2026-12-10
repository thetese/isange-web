"use client";

import { Pause, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

/** Phones held upright get the two portrait clips; wide screens get the landscape clip. */
const PORTRAIT_CLIPS = [
  "/videos/hero-plasterboard-delivery.mp4",
  "/videos/hero-cement-unloading.mp4",
] as const;
const LANDSCAPE_CLIPS = ["/videos/hero-cement-truck.mp4"] as const;

type NetworkInformation = { saveData?: boolean; effectiveType?: string };

function useMediaQuery(query: string, initial: boolean): boolean {
  const [matches, setMatches] = useState(initial);
  useEffect(() => {
    const list = window.matchMedia(query);
    const update = () => setMatches(list.matches);
    update();
    list.addEventListener("change", update);
    return () => list.removeEventListener("change", update);
  }, [query]);
  return matches;
}

/**
 * Decorative looping background video for the homepage hero.
 *
 * - Renders nothing server-side; the hero's static image stays visible underneath and is
 *   what shows if video is skipped, blocked or still loading.
 * - Starts only after the page is idle so it never competes with the hero image (LCP).
 * - Skipped for users who prefer reduced motion, enabled data-saver, or are on 2G.
 * - Pauses while scrolled out of view, and has a visible pause button (WCAG 2.2.2).
 */
export function HeroVideo() {
  // Assume reduced motion until we know otherwise, so nothing autoplays before the check.
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)", true);
  const portrait = useMediaQuery("(orientation: portrait)", false);

  const [ready, setReady] = useState(false);
  const [inView, setInView] = useState(true);
  const [userPaused, setUserPaused] = useState(false);
  const [active, setActive] = useState(0);
  const [started, setStarted] = useState(false);

  const wrapperRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);

  const clips = portrait ? PORTRAIT_CLIPS : LANDSCAPE_CLIPS;
  const index = active % clips.length;
  const enabled = ready && !reducedMotion;
  const shouldPlay = enabled && inView && !userPaused;

  // Wait for an idle moment, and skip entirely on slow or data-saving connections.
  useEffect(() => {
    const connection = (navigator as Navigator & { connection?: NetworkInformation }).connection;
    if (
      connection?.saveData ||
      connection?.effectiveType === "slow-2g" ||
      connection?.effectiveType === "2g"
    ) {
      return;
    }
    const start = () => setReady(true);
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(start, { timeout: 1500 });
      return () => window.cancelIdleCallback(id);
    }
    const id = window.setTimeout(start, 600);
    return () => window.clearTimeout(id);
  }, []);

  // Start over from the first clip when the device is rotated.
  useEffect(() => {
    setActive(0);
  }, [portrait]);

  // Pause when the hero is scrolled out of view to save battery and data.
  useEffect(() => {
    const element = wrapperRef.current;
    if (!element || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.05,
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    videoRefs.current.forEach((video, i) => {
      if (!video) return;
      if (i === index && shouldPlay) {
        video.muted = true;
        if (video.ended) video.currentTime = 0;
        // Autoplay can still be refused (for example iOS low-power mode). That is fine:
        // the hero image underneath simply stays visible.
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }, [index, shouldPlay, clips]);

  const handleEnded = useCallback(() => {
    setActive((current) => (current + 1) % clips.length);
  }, [clips.length]);

  return (
    <div ref={wrapperRef} className="absolute inset-0 overflow-hidden">
      {enabled
        ? clips.map((src, i) => (
            <video
              key={src}
              ref={(element) => {
                videoRefs.current[i] = element;
              }}
              src={src}
              muted
              playsInline
              preload="auto"
              loop={clips.length === 1}
              onEnded={clips.length > 1 ? handleEnded : undefined}
              onPlaying={() => setStarted(true)}
              aria-hidden="true"
              tabIndex={-1}
              disablePictureInPicture
              disableRemotePlayback
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                started && i === index ? "opacity-100" : "opacity-0"
              }`}
            />
          ))
        : null}

      {enabled ? (
        <button
          type="button"
          onClick={() => setUserPaused((paused) => !paused)}
          aria-label={userPaused ? "Play background video" : "Pause background video"}
          className="pointer-events-auto absolute bottom-3 right-3 z-10 flex h-10 w-10 items-center justify-center border-2 border-white/70 bg-ink/70 text-white transition-colors hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {userPaused ? (
            <Play className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Pause className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      ) : null}
    </div>
  );
}
