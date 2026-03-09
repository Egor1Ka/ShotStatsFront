"use client";

import { useLocale } from "@/contexts/LocaleContext";
import { useTheme } from "@/contexts/ThemeContext";

function SunIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  );
}

function MoonIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
  );
}

export default function ThemeSwitcher() {
  const { theme, toggleTheme } = useTheme();
  const { t } = useLocale();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={theme === "light" ? t("theme.dark") : t("theme.light")}
      className="relative flex h-9 w-16 shrink-0 items-center rounded-full border-2 border-border bg-surface-alt transition-colors duration-200 hover:border-border-muted focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-[var(--theme-bg)]"
    >
      <span
        className="absolute top-1 flex h-6 w-6 items-center justify-center rounded-full bg-accent text-white shadow-[0_0_12px_rgba(255,42,0,0.3)] transition-all duration-250 ease-out"
        style={{
          left: theme === "light" ? "4px" : "calc(100% - 28px)",
        }}
      >
        {theme === "light" ? <SunIcon /> : <MoonIcon />}
      </span>
    </button>
  );
}
