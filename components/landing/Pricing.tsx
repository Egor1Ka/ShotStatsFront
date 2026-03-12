"use client";

import { useState } from "react";
import { getLoginUrl, createCheckoutSession } from "@/lib/backend";
import { useLocale } from "@/contexts/LocaleContext";
import { useAuth } from "@/contexts/AuthContext";

const PLAN_IDS = ["base", "pro"] as const;
const POPULAR_PLAN: (typeof PLAN_IDS)[number] = "pro";
const PLAN_PRICES: Record<(typeof PLAN_IDS)[number], string | null> = { base: null, pro: "7" };
const PLAN_FEATURE_KEYS = {
  base: ["f1", "f2", "f3"],
  pro: ["f1", "f2", "f3"],
} as const;

const SUBSCRIPTION_PLANS: (typeof PLAN_IDS)[number][] = ["pro"];

const BUTTON_CLASS = {
  popular: "btn-hoopstats w-full justify-center py-5",
  standard: "btn-hoopstats-outline w-full justify-center py-5",
} as const;

const isPopularPlan = (planId: (typeof PLAN_IDS)[number]) =>
  planId === POPULAR_PLAN;

function PriceCard({
  planId,
  popular,
  t,
  isLoggedIn,
  onSubscribe,
  checkoutLoading,
  checkoutError,
}: {
  planId: (typeof PLAN_IDS)[number];
  popular: boolean;
  t: (key: string) => string;
  isLoggedIn: boolean;
  onSubscribe: (planCode: string) => void;
  checkoutLoading: boolean;
  checkoutError: string | null;
}) {
  const price = PLAN_PRICES[planId];
  const period = t("pricing.period");
  const name = t(`pricing.${planId}.name`);
  const description = t(`pricing.${planId}.desc`);
  const cta = t(`pricing.${planId}.cta`);
  const featureKeys = PLAN_FEATURE_KEYS[planId];
  const showSubscribeButton = isLoggedIn && SUBSCRIPTION_PLANS.includes(planId);
  const buttonClass = BUTTON_CLASS[popular ? "popular" : "standard"];

  const renderFeatureItem = (fk: string) => (
    <li key={fk} className="price-feature-item">
      <span className="price-feature-plus">+</span>
      {t(`pricing.${planId}.${fk}`)}
    </li>
  );

  return (
    <div
      className={[
        "relative border bg-[var(--theme-modal-bg)] px-8 py-12",
        popular ? "card-hoopstats-popular" : "border-border",
      ].join(" ")}
    >
      {popular && <span className="badge-popular">{t("pricing.badge")}</span>}
      <span className={popular ? "price-name-accent" : "price-name"}>
        {name}
      </span>
      <div className="price-value">
        {price === null ? (
          t("pricing.free")
        ) : (
          <>{price}{" "}<span className="price-period">{period}</span></>
        )}
      </div>
      <p className="price-desc">{description}</p>
      <ul className="mb-12 mt-0 list-none space-y-4 pl-0">
        {featureKeys.map(renderFeatureItem)}
      </ul>
      {showSubscribeButton ? (
        <>
          <button
            type="button"
            className={buttonClass}
            disabled={checkoutLoading}
            onClick={() => onSubscribe(planId)}
          >
            {checkoutLoading ? t("pricing.subscribeLoading") : cta}
          </button>
          {checkoutError && (
            <p className="mt-3 text-sm text-danger" role="alert">
              {checkoutError}
            </p>
          )}
        </>
      ) : (
        <a
          href={getLoginUrl()}
          className={buttonClass}
          rel="noopener noreferrer"
        >
          {cta}
        </a>
      )}
    </div>
  );
}

const getCheckoutErrorMessage = (err: unknown): string =>
  err instanceof Error ? err.message : "Failed to create checkout";

function useCheckoutRedirect() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCheckoutError = (err: unknown) => {
    setError(getCheckoutErrorMessage(err));
    setLoading(false);
  };

  const startCheckout = async (planCode: string) => {
    if (loading) return;
    setLoading(true);
    setError(null);
    try {
      const { checkout_url } = await createCheckoutSession(planCode);
      window.location.href = checkout_url;
    } catch (err) {
      handleCheckoutError(err);
    }
  };

  return { startCheckout, checkoutLoading: loading, checkoutError: error };
}

export default function Pricing() {
  const { t } = useLocale();
  const { user } = useAuth();
  const { startCheckout, checkoutLoading, checkoutError } = useCheckoutRedirect();
  const isLoggedIn = !!user;

  const renderPriceCard = (planId: (typeof PLAN_IDS)[number]) => (
    <PriceCard
      key={planId}
      planId={planId}
      popular={isPopularPlan(planId)}
      t={t}
      isLoggedIn={isLoggedIn}
      onSubscribe={startCheckout}
      checkoutLoading={checkoutLoading}
      checkoutError={checkoutError}
    />
  );

  return (
    <section
      id="pricing"
      className="scroll-mt-20 bg-surface-alt py-32"
    >
      <div className="landing-grid">
        <div className="landing-inner">
          <div className="section-header section-header-centered">
            <span className="section-label">{t("pricing.label")}</span>
            <h2 className="section-title">{t("pricing.title")}</h2>
          </div>
          <div className="grid gap-8 lg:grid-cols-2 max-w-3xl mx-auto">
            {PLAN_IDS.map(renderPriceCard)}
          </div>
        </div>
      </div>
    </section>
  );
}
