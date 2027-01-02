import type { Metadata } from "next";
import {
  DEFAULT_LOCALE,
  LOCALE_META,
  SUPPORTED_LOCALES,
  type SupportedLocale,
} from "./config";

const SITE_URL = "https://www.aravinnovations.com";

export function buildLocalizedMetadata(options: {
  locale: SupportedLocale;
  path: string;
  title: string;
  description: string;
}): Metadata {
  const normalizedPath = options.path.startsWith("/") ? options.path : `/${options.path}`;
  const cleanPath = normalizedPath === "/" ? "" : normalizedPath;

  const canonical =
    options.locale === DEFAULT_LOCALE
      ? `${SITE_URL}${cleanPath || "/"}`
      : `${SITE_URL}/${options.locale}${cleanPath}`;

  const languages: Record<string, string> = {};
  for (const loc of SUPPORTED_LOCALES) {
    languages[loc] =
      loc === DEFAULT_LOCALE
        ? `${SITE_URL}${cleanPath || "/"}`
        : `${SITE_URL}/${loc}${cleanPath}`;
  }
  languages["x-default"] = `${SITE_URL}${cleanPath || "/"}`;

  return {
    title: options.title,
    description: options.description,
    alternates: {
      canonical,
      languages,
    },
    openGraph: {
      type: "website",
      locale: LOCALE_META[options.locale].ogLocale,
      url: canonical,
      siteName: "Arav Innovations",
      title: options.title,
      description: options.description,
    },
    twitter: {
      card: "summary_large_image",
      title: options.title,
      description: options.description,
    },
  };
}
