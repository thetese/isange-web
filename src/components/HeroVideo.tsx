"use client";

import { Pause, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

const HERO_CLIPS = [
  {
    src: "/videos/hero-cement-truck.mp4",
    label: "Cement Fleet",
    position: "object-center",
  },
  {
    src: "/videos/hero-cement-unloading.mp4",
    label: "Yard Offloading",
    position: "object-[50%_38%]",
  },
  {
    src: "/videos/hero-plasterboard-delivery.mp4",
    label: "Site Delivery",
    position: "object-[50%_45%]",
  },
] as const;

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
 * Loops all three Isange yard & delivery videos seamlessly in the homepage hero
 * with smooth crossfades, manual 01/02/03 clip selection, and a pause toggle.
 */
export function HeroVideo() {
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)", true);

  const [ready, setReady] = useState(false);
  const [inView, setInView] = useState(true);
  const [userPaused, setUserPaused] = useState(false);
  const [active, setActive] = useState(0);
  const [started, setStarted] = useState(false);

  const wrapperRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);

  const index = active % HERO_CLIPS.length;
  const enabled = ready && !reducedMotion;
  const shouldPlay = enabled && inView && !userPaused;

  // Defer video startup until browser idle; skip on 2G or data-saver connections.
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
      const id = window.requestIdleCallback(start, { timeout: 1200 });
      return () => window.cancelIdleCallback(id);
    }
    const id = window.setTimeout(start, 450);
    return () => window.clearTimeout(id);
  }, []);

  // Pause playback when hero scrolls out of view.
  useEffect(() => {
    const element = wrapperRef.current;
    if (!element || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.05,
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  // Keep only the active clip playing; reset others cleanly.
  useEffect(() => {
    videoRefs.current.forEach((video, i) => {
      if (!video) return;
      if (i === index && shouldPlay) {
        video.muted = true;
        if (video.ended) video.currentTime = 0;
        video.play().catch(() => {});
      } else {
        video.pause();
        if (i !== index && video.currentTime > 0) {
          video.currentTime = 0;
        }
      }
    });
  }, [index, shouldPlay]);

  const handleEnded = useCallback(() => {
    setActive((current) => (current + 1) % HERO_CLIPS.length);
  }, []);

  function selectClip(targetIndex: number) {
    setActive(targetIndex);
    setUserPaused(false);
    const targetVideo = videoRefs.current[targetIndex];
    if (targetVideo) {
      targetVideo.currentTime = 0;
      targetVideo.muted = true;
      targetVideo.play().catch(() => {});
    }
  }

  return (
    <div ref={wrapperRef} className="pointer-events-none absolute inset-0 overflow-hidden">
      {enabled
        ? HERO_CLIPS.map((clip, i) => (
            <video
              key={clip.src}
              ref={(element) => {
                videoRefs.current[i] = element;
              }}
              src={clip.src}
              muted
              playsInline
              preload={i === 0 ? "auto" : "metadata"}
              onEnded={handleEnded}
              onPlaying={() => setStarted(true)}
              aria-hidden="true"
              tabIndex={-1}
              disablePictureInPicture
              disableRemotePlayback
              className={`absolute inset-0 h-full w-full object-cover ${clip.position} transition-opacity duration-700 ${
                started && i === index ? "opacity-100" : "opacity-0"
              }`}
            />
          ))
        : null}

      {/* Clean directional scrim for left-column text contrast over all 3 clips */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-navy/92 via-navy/65 to-navy/20" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-navy/70 to-transparent" />

      {/* Compact 3-Clip Reel Switcher & Play/Pause */}
      {enabled ? (
        <div className="pointer-events-auto absolute bottom-4 right-4 z-20 flex items-center gap-1 rounded-md border border-white/25 bg-navy/75 p-1 backdrop-blur-sm sm:bottom-6 sm:right-6">
          <div className="flex items-center gap-0.5" role="group" aria-label="Hero yard videos">
            {HERO_CLIPS.map((clip, i) => {
              const isCurrent = i === index;
              return (
                <button
                  key={clip.src}
                  type="button"
                  onClick={() => selectClip(i)}
                  aria-label={`Play clip ${i + 1}: ${clip.label}`}
                  aria-pressed={isCurrent}
                  className={`relative inline-flex h-8 cursor-pointer items-center gap-1.5 rounded px-2.5 font-mono text-[11px] font-semibold transition-colors ${
                    isCurrent
                      ? "bg-white text-ink"
                      : "text-white/75 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {isCurrent ? (
                    <span className="hidden font-sans text-xs font-semibold sm:inline">
                      {clip.label}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>

          <span className="mx-0.5 h-4 w-px bg-white/20" aria-hidden="true" />

          <button
            type="button"
            onClick={() => setUserPaused((paused) => !paused)}
            aria-label={userPaused ? "Play background video" : "Pause background video"}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded text-white/85 transition-colors hover:bg-white/15 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {userPaused ? (
              <Play className="h-3.5 w-3.5 translate-x-0.5" aria-hidden="true" />
            ) : (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      ) : null}
    </div>
  );
}
