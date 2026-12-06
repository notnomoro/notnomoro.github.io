export const siteConfig = {
  name: "Ferrán Ortega",
  url: "https://notnomoro.github.io",
  github: "https://github.com/notnomoro",
  email: "mailto:ferrannn.od@gmail.com",
  terminal: {
    user: "notnomoro",
    host: "github.io",
    initScript: "",
    systemInfo: [
      { key: "GitHub", value: "notnomoro" },
      { key: "URL", value: "notnomoro.github.io" },
      { key: "Projects", value: "teams-scraper, youtube-clean, phpwn, the eyes chico" },
    ],
  },
} as const;

export type SiteConfig = typeof siteConfig;
