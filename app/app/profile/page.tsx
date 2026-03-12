"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { useLocale } from "@/contexts/LocaleContext";
import { getBillingStatus, getLogoutUrl, type BillingStatus } from "@/lib/backend";
import { BILLING_INVALIDATE_EVENT } from "@/lib/billingEvents";
import CurrentPlanCard from "@/components/CurrentPlanCard";

const POLL_INTERVAL_MS = 2000;
const MAX_POLL_ATTEMPTS = 6;

type BannerState = "polling" | "active" | "timeout" | "cancel" | null;

const isSubscriptionActive = (status: BillingStatus): boolean =>
  status.accessSource === "subscription";

const nextAttempt = (count: number) => count + 1;

const dispatchBillingInvalidate = () => {
  window.dispatchEvent(new CustomEvent(BILLING_INVALIDATE_EVENT));
};

const BANNER_CLASS = {
  active: "border-success/30 bg-success/10 text-success",
  polling: "border-border bg-[var(--theme-surface-alt)] text-[var(--theme-text-muted)]",
  timeout: "border-warning-border bg-warning-bg text-warning-text",
  cancel: "border-[var(--theme-text-muted)]/30 bg-[var(--theme-surface-alt)] text-[var(--theme-text-muted)]",
} as const;

export default function ProfilePage() {
  const { user } = useAuth();
  const { t } = useLocale();
  const searchParams = useSearchParams();
  const subscriptionParam = searchParams.get("subscription");
  const didInit = useRef(false);
  const [bannerState, setBannerState] = useState<BannerState>(null);
  const [pollCount, setPollCount] = useState(0);

  useEffect(() => {
    if (didInit.current) return;
    didInit.current = true;
    if (subscriptionParam === "cancel") {
      setBannerState("cancel");
      return;
    }
    if (subscriptionParam === "success") {
      setBannerState("polling");
      setPollCount(1);
      dispatchBillingInvalidate();
    }
  }, [subscriptionParam]);

  useEffect(() => {
    if (bannerState !== "polling") return;
    if (pollCount > MAX_POLL_ATTEMPTS) {
      setBannerState("timeout");
      return;
    }

    const onData = (status: BillingStatus) => {
      if (isSubscriptionActive(status)) {
        setBannerState("active");
      }
    };

    const onPollTimer = () => {
      getBillingStatus().then(onData);
      setPollCount(nextAttempt);
    };

    const timer = setTimeout(onPollTimer, POLL_INTERVAL_MS);
    return () => clearTimeout(timer);
  }, [bannerState, pollCount]);

  if (!user) return null;

  const BANNER_TEXT: Record<NonNullable<BannerState>, string> = {
    active: t("profile.subscriptionSuccess"),
    polling: t("profile.subscriptionPending"),
    timeout: t("profile.subscriptionPendingTimeout"),
    cancel: t("profile.subscriptionCancel"),
  };

  const bannerText = bannerState ? BANNER_TEXT[bannerState] : null;

  return (
    <div className="space-y-8">
      {bannerState && bannerText && (
        <div
          role="status"
          className={`rounded-theme-lg border px-4 py-3 text-sm ${BANNER_CLASS[bannerState]}`}
        >
          {bannerText}
        </div>
      )}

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
              {user.name ? user.name.charAt(0) : "?"}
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
