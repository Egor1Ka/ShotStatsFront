"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { getBillingStatus, createCheckoutSession, type BillingStatus } from "@/lib/backend";
import { BILLING_INVALIDATE_EVENT } from "@/lib/billingEvents";
import { useLocale } from "@/contexts/LocaleContext";
import { useAuth } from "@/contexts/AuthContext";

const CHECKOUT_PLAN_CODE = "pro";
const POLL_INTERVAL_MS = 2000;
const MAX_POLL_ATTEMPTS = 6;

const isSubscriptionActive = (s: BillingStatus | null): boolean =>
  s !== null && s.accessSource !== "free";

const PRO_SESSION_DISPLAY_LIMIT = 100;
const UNLIMITED_THRESHOLD = 99999;

const normalizeRemainingCredits = (remaining: number, consumed: number): number => {
  if (remaining < UNLIMITED_THRESHOLD) return remaining;
  return Math.max(PRO_SESSION_DISPLAY_LIMIT - consumed, 0);
};

const incrementCount = (count: number) => count + 1;

const LOCALE_FORMAT_MAP: Record<string, string> = {
  uk: "uk-UA",
  en: "en-GB",
  ru: "ru-RU",
};

const DEFAULT_LOCALE_FORMAT = "en-GB";

function formatDate(iso: string | null, locale: string): string {
  if (!iso) return "";
  const d = new Date(iso);
  return d.toLocaleDateString(LOCALE_FORMAT_MAP[locale] ?? DEFAULT_LOCALE_FORMAT, {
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

const extractErrorMessage = (err: unknown): string =>
  err instanceof Error ? err.message : "Failed to load";

export default function CurrentPlanCard() {
  const { t, locale } = useLocale();
  const { user } = useAuth();
  const [status, setStatus] = useState<BillingStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [pollCount, setPollCount] = useState(0);

  const handleBillingData = (data: BillingStatus) => setStatus(data);
  const handleBillingError = (err: unknown) => setError(extractErrorMessage(err));

  const refetch = useCallback(() => {
    getBillingStatus().then(handleBillingData).catch(handleBillingError);
  }, []);

  const startPolling = useCallback(() => {
    refetch();
    setPollCount(1);
  }, [refetch]);

  useEffect(() => {
    if (pollCount <= 0 || pollCount > MAX_POLL_ATTEMPTS) return;
    if (isSubscriptionActive(status)) return;

    const onPollTimer = () => {
      refetch();
      setPollCount(incrementCount);
    };

    const timer = setTimeout(onPollTimer, POLL_INTERVAL_MS);
    return () => clearTimeout(timer);
  }, [pollCount, status, refetch]);

  const handleUpgrade = useCallback(async () => {
    if (checkoutLoading || !user) return;
    setCheckoutLoading(true);
    setCheckoutError(null);
    try {
      const { checkout_url } = await createCheckoutSession(CHECKOUT_PLAN_CODE);
      window.location.href = checkout_url;
    } catch (err) {
      setCheckoutError(extractErrorMessage(err));
      setCheckoutLoading(false);
    }
  }, [checkoutLoading, user]);

  useEffect(() => {
    let cancelled = false;

    const onSuccess = (data: BillingStatus) => {
      if (!cancelled) setStatus(data);
    };
    const onError = (err: unknown) => {
      if (!cancelled) setError(extractErrorMessage(err));
    };
    const onComplete = () => {
      if (!cancelled) setLoading(false);
    };

    getBillingStatus().then(onSuccess).catch(onError).finally(onComplete);

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    window.addEventListener(BILLING_INVALIDATE_EVENT, startPolling);
    return () => window.removeEventListener(BILLING_INVALIDATE_EVENT, startPolling);
  }, [startPolling]);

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
  const isPro = planName.toUpperCase() === "PRO";
  const billing = sub?.planSnapshot?.billing;
  const entitlements = (sub?.planSnapshot?.entitlements ?? status.entitlements) as Record<string, boolean | string>;

  return (
    <div
      className={`rounded-theme-lg border bg-modal p-6 ${isPro ? "border-accent" : "border-border shadow-theme-subtle"}`}
      style={isPro ? { boxShadow: "0 0 30px rgba(255, 42, 0, 0.35), 0 0 8px rgba(255, 42, 0, 0.2)" } : undefined}
    >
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
            value={`${normalizeRemainingCredits(sub.remainingCredits, sub.consumedCredits)} / ${billing.durationDays} ${t("plan.days")}`}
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

      {!isSubscription && (
        <div className="mt-6 flex flex-col gap-2 sm:flex-row">
          {user ? (
            <>
              <button
                type="button"
                onClick={handleUpgrade}
                disabled={checkoutLoading}
                className="inline-flex items-center justify-center rounded-lg border border-accent bg-accent px-5 py-2.5 text-sm font-medium text-white transition hover:opacity-90 disabled:opacity-70"
              >
                {checkoutLoading ? t("pricing.subscribeLoading") : t("plan.upgrade")}
              </button>
              {checkoutError && (
                <p className="text-sm text-danger" role="alert">{checkoutError}</p>
              )}
            </>
          ) : (
            <Link
              href="/#pricing"
              className="inline-flex items-center justify-center rounded-lg border border-accent bg-accent px-5 py-2.5 text-sm font-medium text-white transition hover:opacity-90"
            >
              {t("plan.upgrade")}
            </Link>
          )}
        </div>
      )}

      {isSubscription && sub?.expiresAt && (
        <p className="mt-4 text-xs text-[var(--theme-text-muted)]">
          {t("plan.nextBilling", { date: formatDate(sub.expiresAt, locale) })}
        </p>
      )}
    </div>
  );
}
