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

export function HeroVideo() {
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

  useEffect(() => {
    setActive(0);
  }, [portrait]);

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
          className="pointer-events-auto absolute right-4 top-4 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-white/35 bg-navy/75 text-white transition-colors hover:bg-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {userPaused ? (
            <Play className="h-3.5 w-3.5 translate-x-0.5" aria-hidden="true" />
          ) : (
            <Pause className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </button>
      ) : null}
    </div>
  );
}
