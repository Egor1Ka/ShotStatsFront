"use client";

import { useLocale } from "@/contexts/LocaleContext";

const LOGOS = ["CSKA", "ZENIT", "UNICS", "LOKO", "PARMA"] as const;

export default function LogosSection() {
  const { t } = useLocale();

  return (
    <section className="border-y border-border bg-surface py-16">
      <div className="landing-grid">
        <div className="landing-inner flex flex-wrap items-center justify-between gap-8 opacity-50 grayscale">
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--theme-text)]">
            {t("logos.trust")}
          </span>
          {LOGOS.map((name) => (
            <span
              key={name}
              className="font-display text-2xl tracking-wider text-[var(--theme-text)]"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
