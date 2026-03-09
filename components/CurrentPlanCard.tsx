"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { getBillingStatus, type BillingStatus } from "@/lib/backend";
import { BILLING_INVALIDATE_EVENT } from "@/lib/billingEvents";
import { useLocale } from "@/contexts/LocaleContext";

function formatDate(iso: string | null, locale: string): string {
  if (!iso) return "";
  const d = new Date(iso);
  return d.toLocaleDateString(locale === "uk" ? "uk-UA" : locale === "en" ? "en-GB" : "ru-RU", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function PlanFeatureRow({
  label,
  value,
  accent = false,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div className="flex justify-between gap-4 text-sm">
      <span className="text-[var(--theme-text-muted)]">{label}</span>
      <span className={accent ? "text-accent" : "text-[var(--theme-text)]"}>{value}</span>
    </div>
  );
}

export default function CurrentPlanCard() {
  const { t, locale } = useLocale();
  const [status, setStatus] = useState<BillingStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refetch = useCallback(() => {
    getBillingStatus()
      .then((data) => setStatus(data))
      .catch((err) => setError(err instanceof Error ? err.message : "Failed to load"));
  }, []);

  useEffect(() => {
    let cancelled = false;
    getBillingStatus()
      .then((data) => {
        if (!cancelled) setStatus(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err instanceof Error ? err.message : "Failed to load");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const handler = () => refetch();
    window.addEventListener(BILLING_INVALIDATE_EVENT, handler);
    return () => window.removeEventListener(BILLING_INVALIDATE_EVENT, handler);
  }, [refetch]);

  if (loading) {
    return (
      <div className="rounded-theme-lg border border-border bg-modal p-6">
        <p className="text-sm text-[var(--theme-text-muted)]">{t("login.loading")}</p>
      </div>
    );
  }

  if (error || !status) {
    return null;
  }

  const isSubscription = status.accessSource === "subscription";
  const sub = status.activeSubscription;
  const planName = sub?.planSnapshot?.name ?? t("plan.free");
  const billing = sub?.planSnapshot?.billing;
  const entitlements = (sub?.planSnapshot?.entitlements ?? status.entitlements) as Record<string, boolean | string>;

  return (
    <div className="rounded-theme-lg border border-border bg-modal p-6 shadow-theme-subtle">
      <p className="text-xs font-semibold uppercase tracking-wider text-accent">
        {t("plan.currentStatus")}
      </p>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-bold uppercase tracking-wide text-[var(--theme-text)]">
          {planName}
        </h2>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-success/20 px-2.5 py-1 text-xs font-medium text-success">
          <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden />
          {t("plan.active")}
        </span>
      </div>

      <dl className="mt-6 space-y-3">
        {isSubscription && billing && (
          <PlanFeatureRow
            label={t("plan.sessionsPerMonth")}
            value={`${billing.sessionCredits} / ${billing.durationDays} ${t("plan.days")}`}
          />
        )}
        {!isSubscription && (
          <PlanFeatureRow
            label={t("plan.sessionsPerMonth")}
            value={`${status.free.remaining} / ${status.free.limit}`}
          />
        )}
        {isSubscription && entitlements.exportCsv === true && (
          <PlanFeatureRow
            label={t("plan.exportData")}
            value="CSV / PDF"
            accent
          />
        )}
        {!isSubscription && (
          <p className="text-sm text-[var(--theme-text-muted)]">{t("plan.freeDesc")}</p>
        )}
      </dl>

      <div className="mt-6 flex flex-col gap-2 sm:flex-row">
        {isSubscription ? (
          <Link
            href="/#pricing"
            className="inline-flex items-center justify-center rounded-lg border border-accent bg-accent px-5 py-2.5 text-sm font-medium text-white transition hover:opacity-90"
          >
            {t("plan.manageSubscription")}
          </Link>
        ) : (
          <Link
            href="/#pricing"
            className="inline-flex items-center justify-center rounded-lg border border-accent bg-accent px-5 py-2.5 text-sm font-medium text-white transition hover:opacity-90"
          >
            {t("plan.upgrade")}
          </Link>
        )}
      </div>

      {isSubscription && sub?.expiresAt && (
        <p className="mt-4 text-xs text-[var(--theme-text-muted)]">
          {t("plan.nextBilling", { date: formatDate(sub.expiresAt, locale) })}
        </p>
      )}
    </div>
  );
}
