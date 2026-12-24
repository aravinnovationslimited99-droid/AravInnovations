export const SUPPORTED_LOCALES = ["en", "hi", "ar", "de", "fr", "es"] as const;
export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];

export const DEFAULT_LOCALE: SupportedLocale = "en";
export const LOCALE_COOKIE_NAME = "NEXT_LOCALE";

export interface LocaleMeta {
  code: SupportedLocale;
  name: string;
  nativeName: string;
  dir: "ltr" | "rtl";
  ogLocale: string;
}

export const LOCALE_META: Record<SupportedLocale, LocaleMeta> = {
  en: { code: "en", name: "English", nativeName: "English", dir: "ltr", ogLocale: "en_US" },
  hi: { code: "hi", name: "Hindi", nativeName: "हिन्दी", dir: "ltr", ogLocale: "hi_IN" },
  ar: { code: "ar", name: "Arabic", nativeName: "العربية", dir: "rtl", ogLocale: "ar_AE" },
  de: { code: "de", name: "German", nativeName: "Deutsch", dir: "ltr", ogLocale: "de_DE" },
  fr: { code: "fr", name: "French", nativeName: "Français", dir: "ltr", ogLocale: "fr_FR" },
  es: { code: "es", name: "Spanish", nativeName: "Español", dir: "ltr", ogLocale: "es_ES" },
};

export function isSupportedLocale(value: unknown): value is SupportedLocale {
  return typeof value === "string" && (SUPPORTED_LOCALES as readonly string[]).includes(value);
}

export function isRtlLocale(locale: string): boolean {
  return locale === "ar";
}

export function getLocaleDir(locale: string): "ltr" | "rtl" {
  return isRtlLocale(locale) ? "rtl" : "ltr";
}

/**
 * Server-first locale resolution following priority:
 * 1. Explicit locale in the current URL segment
 * 2. Explicit locale preference in cookie
 * 3. Browser Accept-Language header
 * 4. Default English ("en")
 */
export function resolveServerLocale(options: {
  urlLocale?: string | null;
  cookieLocale?: string | null;
  acceptLanguage?: string | null;
}): SupportedLocale {
  if (isSupportedLocale(options.urlLocale)) {
    return options.urlLocale;
  }

  if (isSupportedLocale(options.cookieLocale)) {
    return options.cookieLocale;
  }

  if (options.acceptLanguage) {
    const candidates = options.acceptLanguage
      .split(",")
      .map((part) => part.split(";")[0]?.trim().toLowerCase().slice(0, 2));
    for (const candidate of candidates) {
      if (isSupportedLocale(candidate)) {
        return candidate;
      }
    }
  }

  return DEFAULT_LOCALE;
}
