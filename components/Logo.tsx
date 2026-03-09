"use client";

import { useState } from "react";

const LOGO_SRC = "/logo.png";
const FALLBACK_LABEL = "ShotStats";

type LogoProps = {
  className?: string;
  width?: number;
  height?: number;
  size?: "header" | "login";
  /** В header при false при ошибке загрузки не показывать текст (рядом идёт BrandName) */
  showTextFallback?: boolean;
};

const sizeClasses = {
  header: "h-8 sm:h-9 text-lg sm:text-xl",
  login: "h-10 sm:h-12 text-xl sm:text-2xl",
} as const;

function TextLogo({
  size,
  className,
}: {
  size: "header" | "login";
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center font-bold tracking-tight text-[var(--theme-text)] ${sizeClasses[size]} ${className ?? ""}`}
      aria-label={FALLBACK_LABEL}
    >
      {FALLBACK_LABEL}
    </span>
  );
}

export default function Logo({
  className = "",
  width,
  height,
  size = "header",
  showTextFallback = true,
}: LogoProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  const handleLoad = () => setLoaded(true);
  const handleError = () => setFailed(true);

  const showImage = loaded && !failed;
  const showFallback = !showImage && showTextFallback;
  const w = width ?? (size === "login" ? 180 : 140);
  const h = height ?? (size === "login" ? 48 : 36);

  return (
    <span className={`relative inline-flex items-center ${className}`}>
      {showFallback && <TextLogo size={size} />}
      <img
        src={LOGO_SRC}
        alt=""
        className={`shrink-0 w-auto ${sizeClasses[size]}`}
        width={w}
        height={h}
        onLoad={handleLoad}
        onError={handleError}
        style={showImage ? undefined : { position: "absolute", opacity: 0, pointerEvents: "none" }}
      />
    </span>
  );
}
