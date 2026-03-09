"use client";

import { useEffect } from "react";
import { useLocale } from "@/contexts/LocaleContext";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { t } = useLocale();

  useEffect(() => {
    console.error("App error:", error);
  }, [error]);

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <div className="app-card p-6">
        <h2 className="mb-2 font-display text-xl uppercase tracking-wide text-[var(--theme-text)]">
          {t("error.title")}
        </h2>
        <pre className="mb-4 overflow-auto whitespace-pre-wrap break-words border border-border bg-[var(--theme-bg)] p-3 font-mono text-sm text-label">
          {error.message}
        </pre>
        <p className="mb-4 text-sm text-label">
          {t("error.hint")}
        </p>
        <button
          type="button"
          onClick={reset}
          className="app-btn-primary"
        >
          {t("error.retry")}
        </button>
      </div>
    </div>
  );
}
