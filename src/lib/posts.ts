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

export function bodyWords(markdown: string): string[] {
  const text = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[#>*_`~|]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!text) return [];
  return text.split(" ").filter(Boolean);
}

export function countWords(markdown: string): number {
  return bodyWords(markdown).length;
}

export function readingSeconds(words: number): number {
  return Math.max(15, Math.round(((words / 200) * 60) / 5) * 5);
}

export function readingLabel(words: number): string {
  const seconds = readingSeconds(words);
  if (seconds >= 60) return `≈ ${Math.max(1, Math.round(seconds / 60))} min`;
  return `≈ ${seconds} s`;
}

export type CatalogItem = {
  post: PostEntry;
  number: number;
  seriesIndex: number;
  seriesTotal: number;
  reading: string;
  seconds: number;
  words: number;
  excerpt: string;
  series: "en-una-frase" | "criterio";
};

export function catalogPosts(posts: PostEntry[]): CatalogItem[] {
  const ordered = [...posts].sort(comparePostsAsc);
  const series = ordered.filter((post) => post.data.series === "en-una-frase");
  return ordered.map((post, index) => {
    const words = bodyWords(post.body ?? "");
    return {
      post,
      number: index + 1,
      seriesIndex: post.data.series === "en-una-frase" ? series.indexOf(post) + 1 : 0,
      seriesTotal: series.length,
      reading: readingLabel(words.length),
      seconds: readingSeconds(words.length),
      words: words.length,
      excerpt: words.slice(0, 300).join(" "),
      series: post.data.series === "en-una-frase" ? "en-una-frase" : "criterio",
    };
  });
}
