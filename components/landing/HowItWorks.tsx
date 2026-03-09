"use client";

import { useLocale } from "@/contexts/LocaleContext";

const STEP_KEYS = ["step1", "step2", "step3"] as const;

export default function HowItWorks() {
  const { t } = useLocale();

  return (
    <section
      id="how"
      className="scroll-mt-20 py-32"
      style={{
        background:
          "radial-gradient(circle at 80% 50%, var(--theme-surface-alt), var(--theme-bg))",
      }}
    >
      <div className="landing-grid">
        <div className="landing-inner">
          <div className="section-header">
            <span className="section-label">{t("how.label")}</span>
            <h2 className="section-title">{t("how.title")}</h2>
          </div>
          <div className="relative grid gap-16 md:grid-cols-3">
            <div className="absolute left-0 top-10 z-0 hidden h-px w-full bg-border md:block" />
            {STEP_KEYS.map((key, index) => (
              <div key={key} className="relative z-10">
                <div className="mb-8 flex h-20 w-20 items-center justify-center border border-border-muted bg-[var(--theme-bg)] font-display text-4xl text-accent shadow-[inset_0_0_20px_rgba(0,0,0,0.3)]">
                  {index + 1}
                </div>
                <h4 className="mb-2 text-xl text-[var(--theme-text)]">
                  {t(`how.${key}.title`)}
                </h4>
                <p className="text-sm text-label">
                  {t(`how.${key}.desc`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
