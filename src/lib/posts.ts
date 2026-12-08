import type { CollectionEntry } from "astro:content";

export type PostEntry = CollectionEntry<"posts">;

export function comparePostsAsc(a: PostEntry, b: PostEntry): number {
  const byDate = a.data.date.getTime() - b.data.date.getTime();
  if (byDate !== 0) return byDate;
  return a.data.order - b.data.order;
}

export function comparePostsDesc(a: PostEntry, b: PostEntry): number {
  return comparePostsAsc(b, a);
}

export function countWords(markdown: string): number {
  const text = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[#>*_`~|]/g, " ")
    .trim();
  if (!text) return 0;
  return text.split(/\s+/).filter(Boolean).length;
}

export function readingLabel(words: number): string {
  const seconds = Math.max(15, Math.round(((words / 200) * 60) / 5) * 5);
  if (seconds >= 60) return `≈ ${Math.max(1, Math.round(seconds / 60))} min`;
  return `≈ ${seconds} s`;
}

export type CatalogItem = {
  post: PostEntry;
  number: number;
  seriesIndex: number;
  seriesTotal: number;
  reading: string;
};

export function catalogPosts(posts: PostEntry[]): CatalogItem[] {
  const ordered = [...posts].sort(comparePostsAsc);
  const series = ordered.filter((post) => post.data.series === "en-una-frase");
  return ordered.map((post, index) => ({
    post,
    number: index + 1,
    seriesIndex: post.data.series === "en-una-frase" ? series.indexOf(post) + 1 : 0,
    seriesTotal: series.length,
    reading: readingLabel(countWords(post.body ?? "")),
  }));
}
