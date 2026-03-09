"use client";

import { useLocale } from "@/contexts/LocaleContext";

const FEEDBACK_KEYS = ["coach", "player", "analyst"] as const;

function StarRating({ className }: { className?: string }) {
  return (
    <span
      className={`font-medium tracking-wide text-accent ${className ?? ""}`}
      aria-hidden
    >
      ★★★★★
    </span>
  );
}

function TestimonialCard({
  itemKey,
  t,
}: {
  itemKey: (typeof FEEDBACK_KEYS)[number];
  t: (key: string) => string;
}) {
  const initial = t(`feedback.items.${itemKey}.name`).charAt(0);

  return (
    <div className="flex flex-col rounded-lg border border-border bg-[var(--theme-surface)] p-6 text-left">
      <StarRating className="mb-4 text-lg" />
      <blockquote className="mb-6 flex-1 text-base leading-relaxed italic text-[var(--theme-text)]">
        «{t(`feedback.items.${itemKey}.quote`)}»
      </blockquote>
      <div className="flex items-center gap-3">
        <div
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-border bg-[var(--theme-bg-elevated)] font-display text-xl text-accent"
          aria-hidden
        >
          {initial}
        </div>
        <div className="min-w-0">
          <p className="truncate font-medium text-[var(--theme-text)]">
            {t(`feedback.items.${itemKey}.name`)}
          </p>
          <p className="text-sm text-[var(--theme-text-muted)]">
            {t(`feedback.items.${itemKey}.role`)}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Feedback() {
  const { t } = useLocale();

  return (
    <section
      id="feedback"
      className="scroll-mt-20 border-t border-border bg-[var(--theme-bg)] py-32"
    >
      <div className="landing-grid">
        <div className="landing-inner">
          <div className="section-header">
            <span className="section-label">{t("feedback.label")}</span>
            <h2 className="section-title">{t("feedback.title")}</h2>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {FEEDBACK_KEYS.map((key) => (
              <TestimonialCard key={key} itemKey={key} t={t} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
