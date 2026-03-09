"use client";

import { useLocale } from "@/contexts/LocaleContext";

const FEATURE_KEYS = [
  "realtime",
  "upload",
  "zones",
  "history",
  "accuracy",
  "devices",
] as const;

const ICON_REALTIME = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-12 w-12 text-accent" aria-hidden>
    <circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="3" />
    <line x1="12" y1="2" x2="12" y2="4" /><line x1="12" y1="20" x2="12" y2="22" />
    <line x1="22" y1="12" x2="20" y2="12" /><line x1="4" y1="12" x2="2" y2="12" />
  </svg>
);
const ICON_UPLOAD = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-12 w-12 text-accent" aria-hidden>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" />
  </svg>
);
const ICON_ZONES = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-12 w-12 text-accent" aria-hidden>
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
    <line x1="3" y1="9" x2="21" y2="9" /><line x1="9" y1="21" x2="9" y2="9" />
  </svg>
);
const ICON_HISTORY = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-12 w-12 text-accent" aria-hidden>
    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
  </svg>
);
const ICON_ACCURACY = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-12 w-12 text-accent" aria-hidden>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /><path d="M2 12h20" />
  </svg>
);
const ICON_DEVICES = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-12 w-12 text-accent" aria-hidden>
    <rect x="5" y="2" width="14" height="20" rx="2" ry="2" /><line x1="12" y1="18" x2="12.01" y2="18" />
  </svg>
);

const FEATURE_ICONS = [
  ICON_REALTIME,
  ICON_UPLOAD,
  ICON_ZONES,
  ICON_HISTORY,
  ICON_ACCURACY,
  ICON_DEVICES,
] as const;

const NUMS = ["01", "02", "03", "04", "05", "06"] as const;

export default function Features() {
  const { t } = useLocale();

  return (
    <section
      id="features"
      className="scroll-mt-20 border-t border-b border-border bg-surface py-32"
    >
      <div className="landing-grid">
        <div className="landing-inner">
          <div className="section-header">
            <span className="section-label">{t("features.label")}</span>
            <h2 className="section-title">{t("features.title")}</h2>
          </div>
          <div className="grid grid-cols-1 border border-border bg-border gap-px md:grid-cols-2 lg:grid-cols-3">
            {FEATURE_KEYS.map((key, index) => (
              <div key={key} className="feature-card">
                <span className="feature-num">{NUMS[index]}</span>
                <div className="mb-8">{FEATURE_ICONS[index]}</div>
                <h3 className="mb-4 text-2xl text-[var(--theme-text)]">
                  {t(`features.items.${key}.title`)}
                </h3>
                <p className="text-sm text-[var(--theme-text-muted)]">
                  {t(`features.items.${key}.desc`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
