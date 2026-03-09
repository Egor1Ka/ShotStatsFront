"use client";

import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import { useLocale } from "@/contexts/LocaleContext";
import { getLogoutUrl } from "@/lib/backend";
import CurrentPlanCard from "@/components/CurrentPlanCard";

export default function ProfilePage() {
  const { user } = useAuth();
  const { t } = useLocale();

  if (!user) {
    return null;
  }

  return (
    <div className="space-y-8">
      <h1 className="font-display text-2xl uppercase tracking-wide text-[var(--theme-text)]">
        {t("profile.title")}
      </h1>
      <div className="max-w-md rounded-theme-lg bg-modal p-6 shadow-theme-subtle">
        <div className="flex items-center gap-4">
          {user.avatar ? (
            <img
              src={user.avatar}
              alt=""
              className="h-20 w-20 rounded-full border-2 border-border"
              width={80}
              height={80}
            />
          ) : (
            <div
              className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-border bg-[var(--theme-surface-alt)] font-display text-3xl text-accent"
              aria-hidden
            >
              {user.name?.charAt(0) ?? "?"}
            </div>
          )}
          <div className="min-w-0">
            <p className="truncate text-lg font-medium text-[var(--theme-text)]">
              {user.name}
            </p>
            <p className="text-sm text-[var(--theme-text-muted)]">
              {t("profile.email")}: {user.email}
            </p>
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-6">
          <a
            href={getLogoutUrl()}
            className="inline-flex items-center justify-center rounded-lg border border-accent bg-accent px-6 py-3 font-mono text-sm font-bold uppercase tracking-wider text-white transition hover:opacity-90"
          >
            {t("profile.logout")}
          </a>
        </div>
      </div>
      

      <section className="max-w-md" aria-labelledby="plan-heading">
        <h2
          id="plan-heading"
          className="mb-3 text-sm font-semibold uppercase tracking-wider text-[var(--theme-text-muted)]"
        >
          {t("nav.pricing")}
        </h2>
        <CurrentPlanCard />
      </section>
    </div>
  );
}
