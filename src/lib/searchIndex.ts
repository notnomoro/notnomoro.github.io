import { getCollection } from "astro:content";
import { getTranslations } from "../i18n/translations";
import type { Locale } from "../i18n/locales";
import { getEntrySlug } from "../i18n/locales";
import { filterByLocale } from "./content";
import { catalogPosts } from "./posts";

export async function searchPayload(locale: Locale) {
  const t = getTranslations(locale);
  const items = catalogPosts(filterByLocale(await getCollection("posts"), locale));
  return items.map((item) => ({
    slug: getEntrySlug(item.post.id),
    title: item.post.data.title,
    summary: item.post.data.summary,
    topic: t.blog.topics[item.post.data.topic],
    techniques: item.post.data.techniques.map((id) => t.blog.techniques[id]),
    platform: t.blog.platforms[item.post.data.platform],
    level: t.blog.levels[item.post.data.level],
    excerpt: item.excerpt,
  }));
}

export function searchResponse(body: unknown) {
  return new Response(JSON.stringify(body), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
