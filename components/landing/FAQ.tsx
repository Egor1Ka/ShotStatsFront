"use client";

import { useLocale } from "@/contexts/LocaleContext";

const FAQ_ITEM_KEYS = ["camera", "recognition", "mobile", "data", "trial", "cancel"] as const;

export default function FAQ() {
  const { t } = useLocale();

  return (
    <section
      id="faq"
      className="scroll-mt-20 border-t border-border py-32"
    >
      <div className="landing-grid">
        <div className="landing-inner max-w-[800px]">
          <div className="section-header">
            <span className="section-label">{t("faq.label")}</span>
            <h2 className="section-title">{t("faq.title")}</h2>
          </div>
          <div>
            {FAQ_ITEM_KEYS.map((key, index) => (
              <details
                key={key}
                className="border-b border-border first:border-t first:border-border"
                open={index === 4}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between py-8 text-left text-xl font-medium outline-none" style={{ color: 'var(--theme-text)' }}>
                  {t(`faq.items.${key}.q`)}
                </summary>
                <div className="pb-8 text-base leading-relaxed text-label">
                  {t(`faq.items.${key}.a`)}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
