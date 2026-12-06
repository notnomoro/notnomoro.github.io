export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "es";

export const localeLabels: Record<Locale, string> = {
  es: "ES",
  en: "EN",
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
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
  return locale === "es" ? "en" : "es";
}

export function switchLocalePath(currentLocale: Locale, currentPath: string): string {
  const stripped = currentPath.replace(/^\/(es|en)(?=\/|$)/, "") || "/";
  const alternate = getAlternateLocale(currentLocale);
  return getLocalizedPath(alternate, stripped === "" ? "/" : stripped);
}
