export const siteConfig = {
  name: "Ferrán Ortega",
  url: "https://notnomoro.github.io",
  github: "https://github.com/notnomoro",
  email: "mailto:contact.refutable883@slmail.me",
  social: [
    { label: "GitHub", href: "https://github.com/notnomoro" },
    { label: "YouTube", href: "https://www.youtube.com/@notnomoro" },
    { label: "X", href: "https://x.com/nomorooo/" },
  ],
  terminal: {
    user: "notnomoro",
    host: "github.io",
    initScript: "",
    systemInfo: [
      { key: "GitHub", value: "notnomoro" },
      { key: "YouTube", value: "@notnomoro" },
      { key: "X", value: "@nomorooo" },
      { key: "Projects", value: "phpwn (php2shell), teams-scraper, youtube-clean" },
    ],
  },
} as const;

export type SiteConfig = typeof siteConfig;
