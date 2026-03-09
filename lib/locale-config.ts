export type LocaleId = "ru" | "en" | "uk";

export const LOCALE_STORAGE_KEY = "basketball-tracker-locale";

export const LOCALE_NAMES: Record<LocaleId, string> = {
  ru: "Рус",
  en: "Eng",
  uk: "Укр",
};

export const DEFAULT_LOCALE: LocaleId = "ru";
