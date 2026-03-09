"use client";

import { getLoginUrl } from "@/lib/backend";
import { useLocale } from "@/contexts/LocaleContext";

function Barcode() {
  const bars = [
    "h-full w-1",
    "h-3/5 w-px",
    "h-full w-px",
    "h-[30%] w-1",
    "h-full w-px",
    "h-3/5 w-1",
    "h-full w-px",
    "h-[30%] w-px",
    "h-full w-1",
  ];

  return (
    <div
      className="flex h-6 gap-0.5 items-end opacity-80"
      aria-hidden
    >
      {bars.map((cls, i) => (
        <span
          key={i}
          className={`${cls}`}
      style={{ backgroundColor: 'var(--theme-text)' }}
        />
      ))}
    </div>
  );
}

export default function Hero() {
  const { t } = useLocale();

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden py-20">
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-center font-display text-[35vw] leading-[0.7] tracking-[-2vw] text-transparent"
        style={{ WebkitTextStroke: '1px rgba(255,42,0,0.15)' }}
        aria-hidden
      >
        <span className="block text-[rgba(255,42,0,0.05)]">
          STATS
        </span>
        <span className="block text-[rgba(255,42,0,0.05)]">
          DATA
        </span>
      </div>

      <div className="landing-grid">
        <div className="landing-inner relative z-10 grid gap-16 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="section-label">{t("hero.label")}</span>
            <h1 className="font-display text-display-hero uppercase tracking-wide drop-shadow-lg" style={{ color: 'var(--theme-text)' }}>
              {t("hero.title1")}
              <br />
              {t("hero.title2")}
              <br />
              <span className="text-accent">{t("hero.title3")}</span>
            </h1>
            <p className="mt-6 max-w-[480px] text-lg font-medium leading-relaxed text-label">
              {t("hero.subtitle")}
            </p>
            <a href={getLoginUrl()} className="btn-hoopstats mt-8">
              {t("hero.cta")}{" "}
              <span className="ml-2 opacity-50">{t("hero.ctaHint")}</span>
            </a>
            <div className="mt-12 max-w-[480px] border-t border-border pt-6">
              <div className="flex items-center gap-6 font-mono text-xs text-label">
                <Barcode />
                <span>{t("hero.meta")}</span>
              </div>
            </div>
          </div>

          <div
            className="relative flex h-[400px] items-center justify-center border border-border lg:h-[600px]"
            style={{ background: 'radial-gradient(circle at center, var(--theme-surface) 0%, transparent 70%)' }}
          >
            <div className="absolute -top-px -left-px h-4 w-4 border-l-2 border-t-2 border-border-muted" />
            <div className="absolute -top-px -right-px h-4 w-4 border-r-2 border-t-2 border-border-muted" />
            <div className="absolute -bottom-px -left-px h-4 w-4 border-b-2 border-l-2 border-border-muted" />
            <div className="absolute -bottom-px -right-px h-4 w-4 border-b-2 border-r-2 border-border-muted" />
            <div className="h-4/5 w-4/5">
              <svg
                viewBox="0 0 500 500"
                className="h-full w-full fill-none stroke-2"
                style={{ stroke: 'var(--theme-border-muted)' }}
                aria-hidden
              >
                <line x1="0" y1="480" x2="500" y2="480" />
                <rect
                  x="175"
                  y="280"
                  width="150"
                  height="200"
                />
                <path d="M 175 280 A 75 75 0 0 1 325 280" />
                <line x1="45" y1="480" x2="45" y2="380" />
                <line x1="455" y1="480" x2="455" y2="380" />
                <path d="M 45 380 A 205 205 0 0 1 455 380" />
                <line x1="220" y1="450" x2="280" y2="450" />
                <circle
                  cx="250"
                  cy="435"
                  r="8"
                  fill="var(--theme-bg)"
                  stroke="var(--theme-accent)"
                  strokeWidth="2"
                />
                <path
                  d="M 100 200 Q 250 50 250 435"
                  className="stroke-[3] stroke-dash-[10_10] animate-dash"
                  style={{ stroke: 'var(--theme-accent)', filter: 'drop-shadow(0 0 8px var(--theme-accent))' }}
                />
                <circle
                  cx="100"
                  cy="200"
                  r="4"
                  fill="var(--theme-text)"
                />
              </svg>
            </div>
            <div className="data-overlay right-[10%] top-[20%]">
              <div className="data-overlay-label">ARC_TRAJECTORY</div>
              <div className="data-overlay-value">44.2°</div>
              <div className="my-2 h-px w-full bg-border-muted" />
              <div className="data-overlay-label">VELOCITY_M/S</div>
              <div className="text-xl font-bold" style={{ color: 'var(--theme-text)' }}>
                7.84
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
