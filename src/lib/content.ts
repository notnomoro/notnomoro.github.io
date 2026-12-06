import type { Locale } from "../i18n/locales";

export function sortByOrder<T extends { data: { order: number } }>(items: T[]): T[] {
  return [...items].sort((a, b) => a.data.order - b.data.order);
}

export function sortByDateDesc<T extends { data: { started: Date } }>(items: T[]): T[] {
  return [...items].sort(
    (a, b) => b.data.started.getTime() - a.data.started.getTime(),
  );
}

export function filterByLocale<T extends { id: string }>(
  items: T[],
  locale: Locale,
): T[] {
  return items.filter((item) => item.id.startsWith(`${locale}/`));
}
