"use client";

import { useLocale } from "@/contexts/LocaleContext";

export default function LivePage() {
  const { t } = useLocale();

  return (
    <div className="relative rounded-2xl overflow-hidden">
      <div className="opacity-30 pointer-events-none select-none blur-sm">
        <div className="flex flex-col items-center justify-center gap-6 py-20 px-4">
          <div className="w-full max-w-2xl aspect-video bg-[var(--theme-surface-alt)] rounded-xl" />
          <div className="flex gap-3">
            <div className="h-10 w-32 rounded-lg bg-[var(--theme-surface-alt)]" />
            <div className="h-10 w-32 rounded-lg bg-[var(--theme-surface-alt)]" />
          </div>
        </div>
      </div>

      <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[var(--theme-bg)]/60 backdrop-blur-sm">
        <div className="flex items-center gap-2 rounded-full bg-accent/15 px-5 py-2">
          <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
          <span className="text-sm font-semibold uppercase tracking-widest text-accent">
            {t("app.comingSoon")}
          </span>
        </div>
        <p className="max-w-xs text-center text-sm text-label">
          {t("app.comingSoonDesc")}
        </p>
      </div>
    </div>
  );
}
