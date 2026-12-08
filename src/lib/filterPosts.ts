export type FilterPost = {
  slug: string;
  topic: string;
  techniques: string[];
  platform: string;
  level: string;
  hay: string;
};

export type FilterState = {
  q: string;
  topic: string[];
  level: string[];
  plat: string[];
  tech: string[];
  hideRead: boolean;
  read: string[];
};

export type Facet = "topic" | "level" | "plat" | "tech";

export function norm(value: string): string {
  return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

export function matches(post: FilterPost, state: FilterState, skip?: Facet): boolean {
  if (skip !== "topic" && state.topic.length && !state.topic.includes(post.topic)) return false;
  if (skip !== "level" && state.level.length && !state.level.includes(post.level)) return false;
  if (skip !== "plat" && state.plat.length && !state.plat.includes(post.platform)) return false;
  if (skip !== "tech" && state.tech.length && !post.techniques.some((item) => state.tech.includes(item))) return false;
  if (state.hideRead && state.read.includes(post.slug)) return false;
  const q = norm(state.q.trim());
  if (!q) return true;
  const tokens = post.hay.split(/[^a-z0-9+#]+/).filter(Boolean);
  return q.split(/\s+/).every((word) => tokens.some((token) => token === word || token.startsWith(word)));
}

export function countFor(posts: FilterPost[], state: FilterState, facet: Facet, value: string): number {
  return posts.filter((post) => {
    const hit =
      facet === "topic"
        ? post.topic === value
        : facet === "level"
          ? post.level === value
          : facet === "plat"
            ? post.platform === value
            : post.techniques.includes(value);
    return hit && matches(post, state, facet);
  }).length;
}
