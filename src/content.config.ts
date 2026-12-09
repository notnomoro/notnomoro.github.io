import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const projects = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    category: z.enum(["security", "infrastructure", "design", "software"]),
    poster: z.string().optional(),
    tech: z.array(z.string()),
    status: z.enum(["completed", "in-progress"]),
    featured: z.boolean().default(false),
    order: z.number(),
    repo: z.url().optional(),
    demo: z.url().optional(),
    problem: z.string(),
    stack: z.array(z.string()),
    execution: z.string(),
    architecture: z.string(),
    results: z.string(),
    date: z.coerce.date(),
    clips: z.array(z.object({ src: z.string(), label: z.string() })).optional(),
  }),
});

const posts = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/posts" }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    topic: z.enum(["bug-bounty", "pentest", "hackthebox", "privacy"]),
    techniques: z.array(
      z.enum(["xss", "ssrf", "idor", "sqli", "recon", "auth", "privesc", "privacy"]),
    ),
    platform: z.enum(["htb", "tryhackme", "portswigger", "bounty", "lab"]),
    level: z.enum(["intro", "medio"]),
    order: z.number(),
    series: z.enum(["en-una-frase"]).optional(),
    date: z.coerce.date(),
    stamp: z.enum(["root", "revshell", "none"]).default("root"),
  }),
});

export const collections = { projects, posts };
