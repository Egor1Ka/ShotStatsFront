"use client";

const BRAND_ORANGE = "text-[var(--theme-brand)]";

type BrandNameProps = {
  className?: string;
  size?: "header" | "login";
};

const sizeClasses = {
  header: "text-lg sm:text-xl",
  login: "text-xl sm:text-2xl",
} as const;

export default function BrandName({ className = "", size = "header" }: BrandNameProps) {
  return (
    <span
      className={`font-display font-bold tracking-tight text-[var(--theme-text)] ${sizeClasses[size]} ${className}`}
      aria-label="ShotStats"
    >
      <span className={BRAND_ORANGE}>Shot</span>
      Stats
    </span>
  );
}
