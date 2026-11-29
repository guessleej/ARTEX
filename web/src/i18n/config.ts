export const DEFAULT_LOCALE = "zh-TW";
export const SUPPORTED_LOCALES = ["zh-CN", DEFAULT_LOCALE, "en"] as const;
export type AppLocale = (typeof SUPPORTED_LOCALES)[number];
export const LOCALE_STORAGE_KEY = "artex_locale";

export function resolveLocale(value: string | null | undefined): AppLocale {
  const v = value ?? "";
  if (/^en(?:-|$)/i.test(v)) return "en";
  if (/^zh-(?:tw|hk|mo)(?:-|$)/i.test(v) || /^zh-hant(?:-|$)/i.test(v)) return "zh-TW";
  return "zh-CN";
}
