export const siteConfig = {
  name: "Ferrán Ortega",
  url: "https://notnomoro.github.io",
  github: "https://github.com/notnomoro",
  email: "mailto:ferrannn.od@gmail.com",
  social: [
    { label: "GitHub", href: "https://github.com/notnomoro" },
    { label: "YouTube", href: "https://www.youtube.com/@notnomoro" },
    { label: "X · nomorooo", href: "https://x.com/nomorooo/" },
    { label: "X · nezfsec", href: "https://x.com/nezfsec" },
  ],
  terminal: {
    user: "notnomoro",
    host: "github.io",
    initScript: "",
    systemInfo: [
      { key: "GitHub", value: "notnomoro" },
      { key: "YouTube", value: "@notnomoro" },
      { key: "X", value: "@nomorooo · @nezfsec" },
      { key: "Projects", value: "phpwn (php2shell), teams-scraper, youtube-clean" },
    ],
  },
} as const;

export type SiteConfig = typeof siteConfig;
