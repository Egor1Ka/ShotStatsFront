"use client";

import { useRef, useState, useEffect } from "react";
import { useLocale } from "@/contexts/LocaleContext";
import { LOCALE_NAMES, type LocaleId } from "@/lib/locale-config";

const LOCALE_IDS: LocaleId[] = ["ru", "en", "uk"];

function FlagUk({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 14" width="20" height="14" aria-hidden>
      <rect width="20" height="7" fill="#0057B7" />
      <rect y="7" width="20" height="7" fill="#FFD700" />
    </svg>
  );
}

function FlagUsa({ className }: { className?: string }) {
  const h = 14 / 13;
  const red = "#BF0A30";
  const blue = "#002868";
  const white = "#fff";
  const stripes = Array.from({ length: 13 }, (_, i) => (
    <rect key={i} x={0} y={i * h} width={20} height={h} fill={i % 2 === 0 ? red : white} />
  ));
  return (
    <svg className={className} viewBox="0 0 20 14" width="20" height="14" aria-hidden>
      {stripes}
      <rect x={0} y={0} width={8} height={7 * h} fill={blue} />
      {[0, 1, 2].map((row) =>
        [0, 1].map((col) => (
          <circle
            key={`${row}-${col}`}
            cx={2 + col * 3}
            cy={1.4 + row * 2.2}
            r={0.45}
            fill={white}
          />
        ))
      )}
    </svg>
  );
}

function LocaleFlag({ localeId }: { localeId: LocaleId }) {
  if (localeId === "uk") return <FlagUk className="shrink-0" />;
  if (localeId === "en") return <FlagUsa className="shrink-0" />;
  return null;
}

export default function LocaleSwitcher() {
  const { locale, setLocale } = useLocale();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);

  const handleSelect = (id: LocaleId) => {
    setLocale(id);
    setOpen(false);
  };

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 rounded-lg border border-border bg-[var(--theme-bg-elevated)] px-3 py-2 text-xs font-medium text-[var(--theme-text)] transition-colors hover:bg-[var(--theme-bg-hover)]"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={LOCALE_NAMES[locale]}
      >
        {locale === "ru" ? (
          <span className="font-mono">{LOCALE_NAMES[locale]}</span>
        ) : (
          <>
            <LocaleFlag localeId={locale} />
            <span className="hidden sm:inline">{LOCALE_NAMES[locale]}</span>
          </>
        )}
        <svg className="h-3.5 w-3.5 shrink-0 opacity-70" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
          <path d="M3 4.5l3 3 3-3" />
        </svg>
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute right-0 top-full z-50 mt-1 min-w-[7rem] rounded-lg border border-border bg-[var(--theme-bg-elevated)] py-1 shadow-lg"
        >
          {LOCALE_IDS.map((id) => {
            const isActive = locale === id;
            return (
              <li key={id} role="option" aria-selected={isActive}>
                <button
                  type="button"
                  onClick={() => handleSelect(id)}
                  className={`flex w-full items-center gap-2 px-3 py-2 text-left text-xs font-medium transition-colors ${
                    isActive
                      ? "bg-accent/15 text-accent"
                      : "text-[var(--theme-text)] hover:bg-[var(--theme-bg-hover)]"
                  }`}
                >
                  {id === "ru" ? (
                    <span className="font-mono">{LOCALE_NAMES[id]}</span>
                  ) : (
                    <>
                      <LocaleFlag localeId={id} />
                      <span>{LOCALE_NAMES[id]}</span>
                    </>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
