import { getCollection } from "astro:content";
import { OGImageRoute } from "astro-og-canvas";
import { filterByLocale } from "../../lib/content";
import { getEntrySlug, type Locale } from "../../i18n/locales";
import { catalogPosts } from "../../lib/posts";

const pages: Record<string, { title: string; number: string }> = {};

for (const locale of ["es", "en", "ru"] as const satisfies readonly Locale[]) {
  for (const item of catalogPosts(filterByLocale(await getCollection("posts"), locale))) {
    const slug = getEntrySlug(item.post.id);
    pages[`${locale}/${slug}`] = {
      title: item.post.data.title,
      number: `#${String(item.number).padStart(2, "0")}`,
    };
  }
}

export const { getStaticPaths, GET } = await OGImageRoute({
  pages,
  getSlug: (path) => path,
  getImageOptions: (_path, page) => ({
    title: page.title,
    description: page.number,
    bgGradient: [[0, 0, 0]],
    border: { color: [196, 21, 21], width: 18, side: "inline-start" },
    padding: 72,
    fonts: ["./src/assets/fonts/IBMPlexMono-Regular.ttf"],
    font: {
      title: {
        families: ["IBM Plex Mono"],
        color: [231, 226, 216],
        size: 64,
        weight: "Normal",
        lineHeight: 1.15,
      },
      description: {
        families: ["IBM Plex Mono"],
        color: [196, 21, 21],
        size: 32,
        weight: "Normal",
      },
    },
  }),
});
