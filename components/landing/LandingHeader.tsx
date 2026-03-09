"use client";

import Link from "next/link";
import Logo from "@/components/Logo";
import BrandName from "@/components/BrandName";
import LocaleSwitcher from "@/components/LocaleSwitcher";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import { useLocale } from "@/contexts/LocaleContext";

const NAV_KEYS = [
  { href: "#features", key: "nav.features" },
  { href: "#how", key: "nav.how" },
  { href: "#pricing", key: "nav.pricing" },
  { href: "#faq", key: "nav.faq" },
] as const;

export default function LandingHeader() {
  const { t } = useLocale();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-[var(--theme-bg)]/95 backdrop-blur-sm">
      <div className="landing-grid">
        <div className="landing-inner flex items-center justify-between gap-4 py-4">
          <Link
            href="/"
            className="flex items-center gap-2"
            aria-label={t("nav.toHome")}
          >
            <Logo size="header" showTextFallback={false} />
            <BrandName size="header" />
          </Link>
          <nav
            className="hidden items-center gap-6 sm:flex"
            aria-label="Main navigation"
          >
            {NAV_KEYS.map(({ href, key }) => (
              <a key={href} href={href} className="link-nav-landing">
                {t(key)}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <LocaleSwitcher />
            <ThemeSwitcher />
            <Link href="/login" className="btn-hoopstats-sm">
              {t("nav.login")}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
