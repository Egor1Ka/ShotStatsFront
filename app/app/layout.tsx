"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import LocaleSwitcher from "@/components/LocaleSwitcher";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import Logo from "@/components/Logo";
import BrandName from "@/components/BrandName";
import FreeTierBanner from "@/components/FreeTierBanner";
import { useAuth } from "@/contexts/AuthContext";
import { useLocale } from "@/contexts/LocaleContext";
import { AnalyzingProvider, useAnalyzing } from "@/contexts/AnalyzingContext";

const NAV_KEYS = [
  { href: "/app/upload", key: "app.upload", soon: false },
  { href: "/app/history", key: "app.history", soon: false },
  { href: "/app/live", key: "app.live", soon: true },
] as const;

function navLinkClass(isActive: boolean): string {
  const base =
    "px-4 py-3 text-base font-medium transition focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-page border-b-2 -mb-[2px]";
  return isActive
    ? `${base} border-accent text-[var(--theme-text)]`
    : `${base} border-transparent text-label hover:text-[var(--theme-text)]`;
}

function SoonBadge() {
  return (
    <span className="absolute -top-4 -right-3 inline-flex items-center gap-1 rounded-xl bg-accent px-2 text-[9px] font-bold uppercase tracking-widest text-white shadow-md shadow-accent/40 whitespace-nowrap">
      <span className="h-1 w-1 rounded-full bg-white/80 animate-pulse" />
      Soon
    </span>
  );
}

function NavLink({
  href,
  label,
  isActive,
  soon,
}: {
  href: string;
  label: string;
  isActive: boolean;
  soon: boolean;
}) {
  return (
    <Link
      href={href}
      role="tab"
      aria-selected={isActive}
      className={`relative ${navLinkClass(isActive)}`}
    >
      {soon && <SoonBadge />}
      {label}
    </Link>
  );
}

function AppLayoutInner({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, loading: authLoading } = useAuth();
  const { t } = useLocale();
  const { isAnalyzing } = useAnalyzing();

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      router.replace("/login");
      return;
    }
  }, [user, authLoading, router]);

  if (authLoading || !user) {
    return (
      <div className="min-h-screen bg-page flex items-center justify-center">
        <p className="text-label">{t("login.loading")}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-page">
      <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
        <div
          className={
            isAnalyzing ? "pointer-events-none opacity-40 select-none" : ""
          }
        >
          <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <Link href="/app/upload" className="flex items-center gap-2">
              <Logo size="header" showTextFallback={false} />
              <BrandName size="header" />
            </Link>
            <div className="flex items-center gap-3">
              <LocaleSwitcher />
              <ThemeSwitcher />
              {user && (
                <Link
                  href="/app/profile"
                  className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-[var(--theme-text)] transition hover:bg-[var(--theme-surface-alt)]"
                >
                  {user.avatar ? (
                    <img
                      src={user.avatar}
                      alt=""
                      className="h-8 w-8 rounded-full"
                      width={32}
                      height={32}
                    />
                  ) : (
                    <span
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/20 font-display text-sm text-accent"
                      aria-hidden
                    >
                      {user.name?.charAt(0) ?? "?"}
                    </span>
                  )}
                  <span className="hidden max-w-[120px] truncate sm:inline">
                    {user.name}
                  </span>
                </Link>
              )}
            </div>
          </header>

          <nav className="mb-6 border-b border-border" role="tablist">
            <div className="flex gap-0">
              {NAV_KEYS.map(({ href, key, soon }) => (
                <NavLink
                  key={href}
                  href={href}
                  label={t(key)}
                  isActive={pathname === href}
                  soon={soon}
                />
              ))}
            </div>
          </nav>
        </div>

        {pathname !== "/app/profile" && (
          <div className="mb-6">
            <FreeTierBanner />
          </div>
        )}

        <main>{children}</main>
      </div>
    </div>
  );
}

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <AnalyzingProvider>
      <AppLayoutInner>{children}</AppLayoutInner>
    </AnalyzingProvider>
  );
}
