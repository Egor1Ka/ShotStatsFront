"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/Logo";
import BrandName from "@/components/BrandName";
import LocaleSwitcher from "@/components/LocaleSwitcher";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import { useAuth } from "@/contexts/AuthContext";
import { useLocale } from "@/contexts/LocaleContext";
import { getLogoutUrl } from "@/lib/backend";

const APP_NAV = [
  { href: "/app/live", key: "app.live" },
  { href: "/app/upload", key: "app.upload" },
  { href: "/app/history", key: "app.history" },
] as const;

function NavLink({
  href,
  label,
  active,
}: {
  href: string;
  label: string;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      className={`border-b-2 pb-1 text-sm font-medium transition-colors ${
        active
          ? "border-accent text-[var(--theme-text)]"
          : "border-transparent text-[var(--theme-text-muted)] hover:text-[var(--theme-text)]"
      }`}
    >
      {label}
    </Link>
  );
}

export default function AppHeader() {
  const pathname = usePathname();
  const { t } = useLocale();
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-[var(--theme-bg)]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2 shrink-0" aria-label={t("nav.toHome")}>
          <Logo size="header" showTextFallback={false} />
          <BrandName size="header" />
        </Link>

        <nav className="flex items-center gap-6" aria-label="App navigation">
          {APP_NAV.map(({ href, key }) => (
            <NavLink
              key={href}
              href={href}
              label={t(key)}
              active={pathname === href}
            />
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <LocaleSwitcher />
          <ThemeSwitcher />
          {user && (
            <>
              <div className="hidden items-center gap-2 sm:flex">
                {user.avatar ? (
                  <img
                    src={user.avatar}
                    alt=""
                    className="h-8 w-8 rounded-full border border-border"
                  />
                ) : (
                  <span
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-accent/20 text-sm font-bold text-accent"
                    aria-hidden
                  >
                    {user.name?.charAt(0) ?? "?"}
                  </span>
                )}
                <span className="max-w-[120px] truncate text-sm text-[var(--theme-text)]">
                  {user.name}
                </span>
              </div>
              <a
                href={getLogoutUrl()}
                className="rounded border border-border bg-[var(--theme-bg-elevated)] px-3 py-2 text-sm font-medium text-[var(--theme-text)] transition-colors hover:bg-[var(--theme-bg-hover)]"
              >
                {t("app.logout")}
              </a>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
