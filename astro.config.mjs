// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import { publishPostIntegration } from './vite.publish-post.mjs';

// https://astro.build/config
// Dev only. POST /api/publish-post writes markdown into src/content/posts.
export default defineConfig({
  site: "https://notnomoro.github.io",
  prefetch: {
    defaultStrategy: "hover",
  },
  integrations: [
    react(),
    mdx(),
    publishPostIntegration(),
    sitemap({
      filter: (page) => !page.includes("/404"),
      i18n: {
        defaultLocale: "es",
        locales: { es: "es-ES", en: "en-US", ru: "ru-RU" },
      },
    }),
  ],
  i18n: {
    defaultLocale: "es",
    locales: ["es", "en", "ru"],
    routing: {
      prefixDefaultLocale: false,
    },
  },

  markdown: {
    syntaxHighlight: false,
    gfm: true,
  },

  vite: {
    plugins: [tailwindcss()]
  }
});