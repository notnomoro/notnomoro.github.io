export const locales = ["es", "en", "ru"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "es";

export const localeLabels: Record<Locale, string> = {
  es: "ES",
  en: "EN",
  ru: "RU",
};

const localePrefix = /^\/(es|en|ru)(?=\/|$)/;

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function stripLocale(path: string): string {
  const stripped = path.replace(localePrefix, "");
  return stripped === "" ? "/" : stripped;
}

export function getLocalizedPath(locale: Locale, path = ""): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (locale === defaultLocale) return normalized === "/" ? "/" : normalized;
  return normalized === "/" ? `/${locale}` : `/${locale}${normalized}`;
}

export function getEntrySlug(id: string): string {
  const segments = id.split("/");
  return segments[segments.length - 1] ?? id;
}

export function getAlternateLocale(locale: Locale): Locale {
  const index = locales.indexOf(locale);
  return locales[(index + 1) % locales.length];
}

export function switchLocalePath(currentLocale: Locale, currentPath: string): string {
  const stripped = stripLocale(currentPath);
  return getLocalizedPath(getAlternateLocale(currentLocale), stripped);
}

export function say(locale: Locale, es: string, en: string, ru: string): string {
  if (locale === "en") return en;
  if (locale === "ru") return ru;
  return es;
}
