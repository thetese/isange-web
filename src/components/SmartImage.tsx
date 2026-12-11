"use client";

import React, { useEffect, useRef, useState } from "react";
import Image, { type ImageProps } from "next/image";

interface SmartImageProps extends Omit<ImageProps, "onLoad"> {
  eager?: boolean;
  skeletonClassName?: string;
}

/**
 * Drop-in Image wrapper that renders a shimmer skeleton while loading,
 * fades in smoothly once decoded, and paints immediately with zero flash
 * when the image is already cached in the browser.
 */
export function SmartImage({
  eager = false,
  priority,
  className = "",
  skeletonClassName = "",
  alt,
  ...props
}: SmartImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [loaded, setLoaded] = useState(Boolean(priority));

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [props.src]);

  return (
    <>
      {!loaded ? (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 skeleton-shimmer ${skeletonClassName}`.trim()}
        />
      ) : null}
      <Image
        ref={imgRef}
        alt={alt}
        priority={priority}
        loading={priority || eager ? "eager" : "lazy"}
        decoding={priority || eager ? "sync" : "async"}
        fetchPriority={priority ? "high" : eager ? "auto" : undefined}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={`${className} transition-opacity duration-200 ${
          loaded ? "opacity-100" : "opacity-0"
        }`.trim()}
        {...props}
      />
    </>
  );
}
