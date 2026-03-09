/**
 * Семантические токены темы. Значения задаются в globals.css через CSS-переменные.
 * Используй классы Tailwind: bg-surface, text-muted, border-default и т.д.
 */
export const THEME_KEYS = {
  /** Фон страницы */
  background: "var(--theme-bg)",
  /** Фон карточек, панелей */
  surface: "var(--theme-surface)",
  /** Фон второстепенных блоков (placeholder, пустые состояния) */
  surfaceAlt: "var(--theme-surface-alt)",
  /** Основной текст */
  text: "var(--theme-text)",
  /** Второстепенный текст */
  textMuted: "var(--theme-text-muted)",
  /** Границы по умолчанию */
  border: "var(--theme-border)",
  /** Пунктирные / слабые границы */
  borderMuted: "var(--theme-border-muted)",
  /** Основная кнопка, ссылки */
  primary: "var(--theme-primary)",
  primaryHover: "var(--theme-primary-hover)",
  /** Успех (старт, точность высокая) */
  success: "var(--theme-success)",
  successHover: "var(--theme-success-hover)",
  /** Опасность (стоп, ошибки) */
  danger: "var(--theme-danger)",
  dangerHover: "var(--theme-danger-hover)",
  /** Предупреждение (алерты) */
  warningBg: "var(--theme-warning-bg)",
  warningText: "var(--theme-warning-text)",
  warningBorder: "var(--theme-warning-border)",
  /** Нейтральные кнопки (Выйти, Обновить) */
  neutralButton: "var(--theme-neutral-button)",
  neutralButtonHover: "var(--theme-neutral-button-hover)",
  /** Обводка зон на площадке (HalfCourt) */
  courtLine: "var(--theme-court-line)",
  /** Фон площадки */
  courtBg: "var(--theme-court-bg)",
  /** Точность: высокий / средний / низкий */
  accuracyHigh: "var(--theme-accuracy-high)",
  accuracyMid: "var(--theme-accuracy-mid)",
  accuracyLow: "var(--theme-accuracy-low)",
  /** Радиусы */
  radiusSm: "var(--theme-radius-sm)",
  radiusMd: "var(--theme-radius-md)",
  radiusLg: "var(--theme-radius-lg)",
  radiusFull: "var(--theme-radius-full)",
} as const;

export type ThemeId = "light" | "dark";

export const THEME_STORAGE_KEY = "basketball-tracker-theme";
