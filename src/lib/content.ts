import type { Locale } from "../i18n/locales";

export function sortByOrder<T extends { data: { order: number } }>(items: T[]): T[] {
  return [...items].sort((a, b) => a.data.order - b.data.order);
}

export function sortByDateDesc<T extends { data: { started: Date } }>(items: T[]): T[] {
  return [...items].sort(
    (a, b) => b.data.started.getTime() - a.data.started.getTime(),
  );
}

function entrySlug(id: string): string {
  const segments = id.split("/");
  return segments[segments.length - 1] ?? id;
}

export function filterByLocale<T extends { id: string }>(
  items: T[],
  locale: Locale,
): T[] {
  const own = items.filter((item) => item.id.startsWith(`${locale}/`));
  if (locale !== "ru") return own;
  const taken = new Set(own.map((item) => entrySlug(item.id)));
  const english = items.filter(
    (item) => item.id.startsWith("en/") && !taken.has(entrySlug(item.id)),
  );
  return [...own, ...english];
}
