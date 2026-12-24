"use client";

import * as React from "react";
import { useLocale, useTranslations } from "next-intl";
import { useRouter, usePathname } from "@/i18n/routing";
import {
  DEFAULT_LOCALE,
  LOCALE_COOKIE_NAME,
  getLocaleDir,
  isRtlLocale,
  isSupportedLocale,
  type SupportedLocale,
} from "./config";
import { translatePhrase } from "./phrases";

interface I18nContextValue {
  locale: SupportedLocale;
  isRtl: boolean;
  t: ReturnType<typeof useTranslations>;
  tPhrase: (text: string) => string;
  setLocale: (nextLocale: SupportedLocale) => void;
}

const I18nContext = React.createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const rawLocale = useLocale();
  const locale: SupportedLocale = isSupportedLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const isRtl = isRtlLocale(locale);
  const t = useTranslations();
  const router = useRouter();
  const pathname = usePathname();

  React.useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = getLocaleDir(locale);
  }, [locale]);

  const setLocale = React.useCallback(
    (nextLocale: SupportedLocale) => {
      if (nextLocale === locale) return;
      try {
        document.cookie = `${LOCALE_COOKIE_NAME}=${nextLocale}; path=/; max-age=31536000; SameSite=Lax`;
        localStorage.setItem("arav_locale", nextLocale);
        document.documentElement.lang = nextLocale;
        document.documentElement.dir = getLocaleDir(nextLocale);
      } catch {
        // Ignore storage errors in restricted environments
      }
      router.replace(pathname, { locale: nextLocale });
    },
    [locale, pathname, router]
  );

  const tPhrase = React.useCallback(
    (text: string) => translatePhrase(locale, text),
    [locale]
  );

  const value = React.useMemo(
    () => ({ locale, isRtl, t, tPhrase, setLocale }),
    [locale, isRtl, t, tPhrase, setLocale]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = React.useContext(I18nContext);
  if (!ctx) {
    throw new Error("useI18n must be used within an I18nProvider");
  }
  return ctx;
}
