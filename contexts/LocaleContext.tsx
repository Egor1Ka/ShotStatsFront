"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  DEFAULT_LOCALE,
  LOCALE_STORAGE_KEY,
  type LocaleId,
} from "@/lib/locale-config";
import ru from "@/messages/ru.json";
import en from "@/messages/en.json";
import uk from "@/messages/uk.json";

type Messages = typeof ru;

const MESSAGES: Record<LocaleId, Messages> = { ru, en, uk };

function getMessageByPath(obj: unknown, path: string): string | undefined {
  const parts = path.split(".");
  let current: unknown = obj;
  for (const part of parts) {
    if (current === null || typeof current !== "object") return undefined;
    current = (current as Record<string, unknown>)[part];
  }
  return typeof current === "string" ? current : undefined;
}

function interpolate(template: string, params: Record<string, string | number>): string {
  return Object.entries(params).reduce(
    (acc, [key, value]) => acc.replace(new RegExp(`\\{${key}\\}`, "g"), String(value)),
    template
  );
}

export type TParams = Record<string, string | number>;

interface LocaleContextValue {
  locale: LocaleId;
  setLocale: (locale: LocaleId) => void;
  t: (key: string, params?: TParams) => string;
  messages: Messages;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

function readStoredLocale(): LocaleId {
  if (typeof window === "undefined") return DEFAULT_LOCALE;
  const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
  if (stored === "ru" || stored === "en" || stored === "uk") return stored;
  return DEFAULT_LOCALE;
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<LocaleId>(DEFAULT_LOCALE);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored = readStoredLocale();
    setLocaleState(stored);
    setMounted(true);
  }, []);

  const setLocale = useCallback((next: LocaleId) => {
    setLocaleState(next);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
      document.documentElement.lang = next;
    }
  }, []);

  const messages = MESSAGES[locale];

  const t = useCallback(
    (key: string, params?: TParams): string => {
      const raw = getMessageByPath(messages, key);
      const value = raw ?? key;
      if (params && Object.keys(params).length > 0) {
        return interpolate(value, params);
      }
      return value;
    },
    [messages]
  );

  const value = useMemo<LocaleContextValue>(
    () => ({ locale, setLocale, t, messages }),
    [locale, setLocale, t, messages]
  );

  useEffect(() => {
    if (!mounted) return;
    document.documentElement.lang = locale;
  }, [mounted, locale]);

  return (
    <LocaleContext.Provider value={value}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    throw new Error("useLocale must be used within LocaleProvider");
  }
  return ctx;
}
