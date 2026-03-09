"use client";

import { getLoginUrl } from "@/lib/backend";
import { useLocale } from "@/contexts/LocaleContext";

const PLAN_IDS = ["base", "pro", "team"] as const;
const PLAN_PRICES = { base: "0", pro: "299", team: "799" } as const;
const PLAN_FEATURE_KEYS = {
  base: ["f1", "f2", "f3", "f4"],
  pro: ["f1", "f2", "f3", "f4", "f5"],
  team: ["f1", "f2", "f3", "f4", "f5"],
} as const;

function PriceCard({
  planId,
  popular,
  t,
}: {
  planId: (typeof PLAN_IDS)[number];
  popular: boolean;
  t: (key: string) => string;
}) {
  const price = PLAN_PRICES[planId];
  const period = t("pricing.period");
  const name = t(`pricing.${planId}.name`);
  const description = t(`pricing.${planId}.desc`);
  const cta = t(`pricing.${planId}.cta`);
  const featureKeys = PLAN_FEATURE_KEYS[planId];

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
        {price}{" "}
        <span className="price-period">{period}</span>
      </div>
      <p className="price-desc">{description}</p>
      <ul className="mb-12 mt-0 list-none space-y-4 pl-0">
        {featureKeys.map((fk) => (
          <li key={fk} className="price-feature-item">
            <span className="price-feature-plus">+</span>
            {t(`pricing.${planId}.${fk}`)}
          </li>
        ))}
      </ul>
      <a
        href={getLoginUrl()}
        className={
          popular
            ? "btn-hoopstats w-full justify-center py-5"
            : "btn-hoopstats-outline w-full justify-center py-5"
        }
      >
        {cta}
      </a>
    </div>
  );
}

export default function Pricing() {
  const { t } = useLocale();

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
          <div className="grid gap-8 lg:grid-cols-3">
            <PriceCard planId="base" popular={false} t={t} />
            <PriceCard planId="pro" popular={true} t={t} />
            <PriceCard planId="team" popular={false} t={t} />
          </div>
        </div>
      </div>
    </section>
  );
}
