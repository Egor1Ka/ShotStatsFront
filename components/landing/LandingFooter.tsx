"use client";

import BrandName from "@/components/BrandName";
import { useLocale } from "@/contexts/LocaleContext";

function Barcode() {
  const bars = [
    "h-[30%] w-1",
    "h-full w-px",
    "h-3/5 w-1",
    "h-full w-px",
    "h-3/5 w-px",
    "h-full w-1",
    "h-[30%] w-px",
    "h-full w-px",
    "h-3/5 w-1",
  ];

  return (
    <div
      className="flex h-4 gap-0.5 items-end opacity-80"
      aria-hidden
    >
      {bars.map((cls, i) => (
        <span key={i} className={cls} style={{ backgroundColor: 'var(--theme-text)' }} />
      ))}
    </div>
  );
}

const FOOTER_NAV_KEYS = [
  {
    titleKey: "footer.product",
    links: [
      { href: "#features", labelKey: "footer.features" },
      { href: "#how", labelKey: "footer.integration" },
      { href: "#pricing", labelKey: "footer.tariffs" },
      { href: "#", labelKey: "footer.updates" },
    ],
  },
  {
    titleKey: "footer.support",
    links: [
      { href: "#faq", labelKey: "footer.knowledgeBase" },
      { href: "#", labelKey: "footer.apiDocs" },
      { href: "#", labelKey: "footer.contacts" },
    ],
  },
  {
    titleKey: "footer.legal",
    links: [
      { href: "#", labelKey: "footer.privacy" },
      { href: "#", labelKey: "footer.terms" },
    ],
  },
] as const;

export default function LandingFooter() {
  const { t } = useLocale();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface py-16">
      <div className="landing-grid">
        <div className="landing-inner">
          <div className="mb-16 grid gap-16 md:grid-cols-2 lg:grid-cols-4">
            <div className="lg:col-span-2">
              <h3 className="mb-4 font-display text-3xl tracking-wider text-[var(--theme-text)]">
                {t("footer.brand")}
              </h3>
              <p className="max-w-[300px] text-sm text-label">
                {t("footer.tagline")}
              </p>
            </div>
            {FOOTER_NAV_KEYS.map((group) => (
              <nav key={group.titleKey} aria-label={t(group.titleKey)}>
                <h4 className="mb-6 font-mono text-sm font-medium uppercase text-[var(--theme-text)]">
                  {t(group.titleKey)}
                </h4>
                <ul className="list-none pl-0">
                  {group.links.map(({ href, labelKey }) => (
                    <li key={labelKey} className="mb-3">
                      <a
                        href={href}
                        className="text-sm text-label transition hover:text-accent"
                      >
                        {t(labelKey)}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-8 font-mono text-xs text-label">
            <span>{t("footer.copyright", { year: currentYear })}</span>
            <Barcode />
            <span>{t("footer.designVer")}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
