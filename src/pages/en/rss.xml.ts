import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import { siteConfig } from "../../data/site.config";
import { filterByLocale } from "../../lib/content";
import { getEntrySlug } from "../../i18n/locales";
import { getTranslations } from "../../i18n/translations";
import { comparePostsDesc } from "../../lib/posts";

export async function GET(context: { site?: URL }) {
  const locale = "en" as const;
  const t = getTranslations(locale);
  const posts = filterByLocale(await getCollection("posts"), locale).sort(comparePostsDesc);
  return rss({
    title: t.meta.blogTitle,
    description: t.meta.blogDescription,
    site: context.site ?? siteConfig.url,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.summary,
      pubDate: post.data.date,
      link: `/en/blog/${getEntrySlug(post.id)}/`,
    })),
  });
}
