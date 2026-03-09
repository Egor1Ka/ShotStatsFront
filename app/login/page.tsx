"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Logo from "@/components/Logo";
import BrandName from "@/components/BrandName";
import { useAuth } from "@/contexts/AuthContext";
import { useLocale } from "@/contexts/LocaleContext";
import { getLoginUrl } from "@/lib/backend";

function GoogleIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden>
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

export default function LoginPage() {
  const router = useRouter();
  const { user, loading } = useAuth();
  const { t } = useLocale();

  useEffect(() => {
    if (loading) return;
    if (user) {
      router.replace("/app/live");
      return;
    }
  }, [user, loading, router]);

  if (loading || user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-page">
        <p className="app-label text-label">{t("login.loading")}</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-page px-4">
      <div
        className="pointer-events-none absolute inset-0 bg-[size:48px_48px] bg-[linear-gradient(var(--theme-border)_1px,transparent_1px),linear-gradient(90deg,var(--theme-border)_1px,transparent_1px)] opacity-30"
        aria-hidden
      />
      <div className="app-card relative w-full max-w-md p-8 shadow-xl">
        <div className="text-center">
          <Logo size="login" className="mx-auto mb-2" />
          <BrandName size="login" className="mb-4 block" />
          <p className="app-label">{t("login.subtitle")}</p>
        </div>
        <div className="mt-8">
          <a
            href={getLoginUrl()}
            className="app-btn-primary flex w-full items-center justify-center gap-3 py-3"
          >
            <GoogleIcon />
            {t("login.google")}
          </a>
        </div>
        <p className="mt-6 text-center">
          <Link
            href="/"
            className="text-sm text-label transition hover:text-[var(--theme-text)]"
          >
            {t("login.toHome")}
          </Link>
        </p>
      </div>
    </div>
  );
}
