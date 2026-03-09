"use client";

import { getLoginUrl } from "@/lib/backend";
import { useLocale } from "@/contexts/LocaleContext";

export default function CTASection() {
  const { t } = useLocale();

  return (
    <section className="relative overflow-hidden border-t border-border bg-[var(--theme-bg)] py-40 text-center">
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap font-display text-[25vw] leading-none opacity-30"
        style={{ color: 'var(--theme-accent)', transform: 'translate(-50%, -50%) scaleY(2)' }}
        aria-hidden
      >
        INITIALIZE
      </div>
      <div className="relative z-10 mx-auto max-w-[800px] px-4">
        <h2 className="section-title font-display text-display-cta drop-shadow-lg">
          {t("cta.title1")}
          <br />
          {t("cta.title2")}
        </h2>
        <p className="mt-6 text-xl text-label">
          {t("cta.subtitle")}
        </p>
        <a href={getLoginUrl()} className="btn-hoopstats mt-12 px-12 py-6 text-base">
          {t("cta.button")}
        </a>
        <span className="mt-6 block font-mono text-xs text-label">
          {t("cta.hint")}
        </span>
      </div>
    </section>
  );
}
