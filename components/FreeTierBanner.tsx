"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { getBillingStatus, type BillingStatus } from "@/lib/backend";
import { BILLING_INVALIDATE_EVENT } from "@/lib/billingEvents";
import { useLocale } from "@/contexts/LocaleContext";

const RING_SIZE = 56;
const RING_STROKE = 4;

function formatSessionsOf(
  used: number,
  limit: number,
  t: (key: string, p?: Record<string, string | number>) => string
): string {
  return t("billing.sessionsOf", { used, limit });
}

function FreeTierRing({
  remaining,
  limit,
  used,
  t,
}: {
  remaining: number;
  limit: number;
  used: number;
  t: (key: string, p?: Record<string, string | number>) => string;
}) {
  const remainingPct = limit > 0 ? (remaining / limit) * 100 : 0;
  const r = (RING_SIZE - RING_STROKE) / 2;
  const cx = RING_SIZE / 2;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (remainingPct / 100) * circumference;

  return (
    <div
      className="relative inline-flex flex-shrink-0 items-center justify-center"
      style={{ width: RING_SIZE, height: RING_SIZE }}
      role="progressbar"
      aria-valuenow={remaining}
      aria-valuemin={0}
      aria-valuemax={limit}
      aria-label={formatSessionsOf(used, limit, t)}
    >
      <svg
        width={RING_SIZE}
        height={RING_SIZE}
        className="-rotate-90"
        aria-hidden
      >
        <circle
          cx={cx}
          cy={cx}
          r={r}
          fill="none"
          stroke="currentColor"
          strokeWidth={RING_STROKE}
          className="text-[var(--theme-modal-bg)]"
        />
        <circle
          cx={cx}
          cy={cx}
          r={r}
          fill="none"
          stroke="currentColor"
          strokeWidth={RING_STROKE}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="text-accent transition-[stroke-dashoffset] duration-300"
        />
      </svg>
      <span className="absolute text-center text-xs font-semibold tabular-nums text-[var(--theme-text)]">
        {remaining}
        <span className="text-[var(--theme-text-muted)]">/{limit}</span>
      </span>
    </div>
  );
}

export default function FreeTierBanner() {
  const { t } = useLocale();
  const [status, setStatus] = useState<BillingStatus | null>(null);
  const [error, setError] = useState<string | null>(null);

  const refetch = useCallback(() => {
    getBillingStatus()
      .then((data) => {
        setStatus(data);
        setError(null);
      })
      .catch(() => {
        // Keep previous status on refetch error
      });
  }, []);

  useEffect(() => {
    let cancelled = false;
    getBillingStatus()
      .then((data) => {
        if (!cancelled) setStatus(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err instanceof Error ? err.message : "Failed to load");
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

  if (error || !status) return null;
  if (status.accessSource === "subscription") return null;

  const { free } = status;
  const used = free.used;
  const limit = free.limit;
  const remaining = free.remaining;
  const remainingPct = limit > 0 ? (remaining / limit) * 100 : 0;

  return (
    <div className="rounded-md border border-accent/40 bg-[var(--theme-surface-alt)] px-4 py-4 shadow-theme-subtle sm:px-5">
      <h3 className="text-base font-semibold uppercase tracking-wide text-[var(--theme-text)]">
        {t("billing.testAccess")}
      </h3>
      <div className="mt-2 flex items-center gap-4">
        <FreeTierRing remaining={remaining} limit={limit} used={used} t={t} />
        <div className="min-w-0 flex-1">
          <p className="flex flex-wrap items-baseline gap-x-2 text-sm text-[var(--theme-text-muted)]">
            <span>{t("billing.freeRemaining", { remaining, limit })}</span>
            <Link
              href="/#pricing"
              className="font-medium text-accent underline decoration-accent underline-offset-2 transition hover:opacity-90"
            >
              {t("billing.viewTariffs")}
            </Link>
          </p>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-md bg-[var(--theme-modal-bg)]">
            <div
              className="h-full rounded-md bg-accent transition-all duration-300"
              style={{ width: `${remainingPct}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
