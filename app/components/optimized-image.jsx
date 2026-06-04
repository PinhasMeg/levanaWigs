"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { PIXIET_FALLBACKS, pixiesetSize } from "../utils/pixieset";

export default function OptimizedImage({
  src,
  alt,
  width,
  height,
  fill = false,
  sizes = "(max-width: 920px) 85vw, 400px",
  priority = false,
  className = "",
  fit = "cover",
  quality = 75,
  displaySize = "large"
}) {
  const [fallbackStep, setFallbackStep] = useState(0);
  const [loaded, setLoaded] = useState(false);

  const resolvedSrc = useMemo(() => {
    const chain = [
      displaySize,
      ...PIXIET_FALLBACKS.filter((size) => size !== displaySize)
    ];
    const size = chain[fallbackStep] || "medium";
    return pixiesetSize(src, size);
  }, [src, displaySize, fallbackStep]);

  const handleError = () => {
    setLoaded(false);
    setFallbackStep((step) => (step < PIXIET_FALLBACKS.length ? step + 1 : step));
  };

  const imageClassName = ["optimized-image", loaded ? "is-loaded" : "is-loading", className]
    .filter(Boolean)
    .join(" ");

  const shared = {
    src: resolvedSrc,
    alt,
    className: imageClassName,
    quality,
    priority,
    sizes,
    onLoad: () => setLoaded(true),
    onError: handleError
  };

  if (fill) {
    return (
      <Image
        {...shared}
        fill
        style={{
          objectFit: fit,
          objectPosition: fit === "cover" ? "center top" : "center center"
        }}
      />
    );
  }

  return (
    <Image
      {...shared}
      width={width || 720}
      height={height || 960}
      style={{ width: "100%", height: "100%", objectFit: fit, objectPosition: "center center" }}
    />
  );
}
