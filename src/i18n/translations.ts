import type { Locale } from "./locales";

export type SiteTranslations = {
  meta: {
    title: string;
    description: string;
    projectsDescription: string;
    ogImageAlt: string;
    projectsTitle: string;
    caseStudySuffix: string;
    notFoundTitle: string;
  };
  nav: {
    about: string;
    systems: string;
    projects: string;
    ops: string;
    contact: string;
    langSwitch: string;
  };
  sections: {
    systems: { title: string; intro: string };
    projects: { title: string };
    ops: { title: string; intro: string };
  };
  bio: string;
  terminal: {
    bootSequence: readonly string[];
    logs: readonly string[];
    help: readonly string[];
    projectsList: readonly string[];
    unknownCommand: (input: string) => string;
  };
  whoami: {
    role: string;
    location: string;
  };
  status: {
    focus: string;
    activeLabs: readonly string[];
    lastDeploy: string;
    focusLabel: string;
    labsLabel: string;
    deployLabel: string;
  };
  skills: Record<string, readonly string[]>;
  caseStudy: {
    back: string;
    viewRepo: string;
    liveDemo: string;
    problem: string;
    stack: string;
    execution: string;
    architecture: string;
    results: string;
    extendedNotes: string;
    gallery: string;
  };
  opsStatus: Record<"active" | "completed" | "research", string>;
  opsUpdated: string;
  notFound: {
    error: string;
    home: string;
  };
  homeLink: string;
};

export const es: SiteTranslations = {
  meta: {
    title: "Ferrán Ortega | Ciberseguridad ofensiva",
    description:
      "Ferrán Ortega. Ciberseguridad ofensiva, phpwn (php2shell), Teams Scraper y Plano, la extensión para quitar anuncios de YouTube.",
    projectsDescription:
      "phpwn, Teams Scraper y Plano: las herramientas públicas de Ferrán Ortega.",
    ogImageAlt: "Ferrán Ortega, ciberseguridad ofensiva",
    projectsTitle: "Proyectos | Ferrán Ortega",
    caseStudySuffix: "Estudio de caso",
    notFoundTitle: "404 | Comando no encontrado",
  },
  nav: {
    about: "sobre mí",
    systems: "sistemas",
    projects: "proyectos",
    ops: "ops",
    contact: "contacto",
    langSwitch: "EN",
  },
  sections: {
    systems: {
      title: "Sistemas y Flujos",
      intro:
        "Infraestructura de producción, pipelines de automatización y flujos operativos — la capa donde los servicios backend encuentran restricciones reales de despliegue.",
    },
    projects: {
      title: "Proyectos",
    },
    ops: {
      title: "Operaciones Actuales",
      intro:
        "Labs activos, investigación en seguridad y aprendizaje continuo — prueba de que la terminal siempre está en ejecución.",
    },
  },
  bio: "Ciberseguridad ofensiva. Busco colaborar en proyectos nuevos.",
  terminal: {
    bootSequence: [
      "> Ferrán Ortega",
      "> Ciberseguridad ofensiva",
      "> phpwn (php2shell), teams-scraper, plano",
    ],
    logs: [],
    help: [
      "Comandos disponibles:",
      "  help      — listar comandos",
      "  status    — en qué estoy",
      "  whoami    — nombre y enfoque",
      "  skills    — habilidades técnicas agrupadas",
      "  projects  — estudios de caso destacados",
      "  clear     — limpiar terminal",
    ],
    projectsList: [
      "Publicado:",
      "  /projects/phpwn",
      "  https://github.com/notnomoro/phpwn",
      "  /projects/teams-scraper",
      "  https://notnomoro.github.io/teams-scraper-wiki/",
      "  /projects/plano",
      "  https://github.com/notnomoro/plano",
    ],
    unknownCommand: (input) =>
      `comando no encontrado: ${input}. Escribe 'help' para ver comandos disponibles.`,
  },
  whoami: {
    role: "Ciberseguridad ofensiva",
    location: "Buscando colaborar",
  },
  status: {
    focus: "Ciberseguridad ofensiva",
    activeLabs: ["phpwn", "teams-scraper", "plano"],
    lastDeploy: "notnomoro.github.io",
    focusLabel: "Foco",
    labsLabel: "Publicado",
    deployLabel: "Último deploy",
  },
  skills: {
    Lenguajes: ["C", "C#", "Python", "Rust", "Go", "JavaScript"],
    Tecnologías: ["Selenium", "SQLite", "HTML", "CSS", "Manifest V3", "Docker", "Astro"],
    Publicado: ["phpwn / php2shell", "Teams Scraper", "Plano"],
  },
  caseStudy: {
    back: "[ ← volver a proyectos ]",
    viewRepo: "[ ver repo ]",
    liveDemo: "[ demo en vivo ]",
    problem: "Problema",
    stack: "Stack Tecnológico",
    execution: "Ejecución",
    architecture: "Arquitectura",
    results: "Resultados",
    extendedNotes: "Notas Extendidas",
    gallery: "Capturas",
  },
  opsStatus: {
    active: "activo",
    completed: "completado",
    research: "investigación",
  },
  opsUpdated: "actualizado",
  notFound: {
    error: "> Error: comando no encontrado",
    home: "[ ./return_home.sh ]",
  },
  homeLink: "[ ← inicio ]",
};

export const en: SiteTranslations = {
  meta: {
    title: "Ferrán Ortega | Offensive security",
    description:
      "Ferrán Ortega. Offensive security, phpwn (php2shell), Teams Scraper, and Plano, the extension that removes YouTube ads.",
    projectsDescription:
      "phpwn, Teams Scraper, and Plano: public tools by Ferrán Ortega.",
    ogImageAlt: "Ferrán Ortega, offensive security",
    projectsTitle: "Projects | Ferrán Ortega",
    caseStudySuffix: "Case Study",
    notFoundTitle: "404 | Command Not Found",
  },
  nav: {
    about: "about",
    systems: "systems",
    projects: "projects",
    ops: "ops",
    contact: "contact",
    langSwitch: "ES",
  },
  sections: {
    systems: {
      title: "Systems & Workflows",
      intro:
        "Production infrastructure, automation pipelines, and operational workflows — the layer where backend services meet real-world deployment constraints.",
    },
    projects: {
      title: "Projects",
    },
    ops: {
      title: "Current Operations",
      intro:
        "Active labs, security research, and continuous learning — proof that the terminal is always running.",
    },
  },
  bio: "Offensive security. Looking to collaborate on new projects.",
  terminal: {
    bootSequence: [
      "> Ferrán Ortega",
      "> Offensive security",
      "> phpwn (php2shell), teams-scraper, plano",
    ],
    logs: [],
    help: [
      "Available commands:",
      "  help      — list commands",
      "  status    — what I'm doing",
      "  whoami    — name and focus",
      "  skills    — grouped technical skills",
      "  projects  — featured case studies",
      "  clear     — clear terminal output",
    ],
    projectsList: [
      "Published:",
      "  /en/projects/phpwn",
      "  https://github.com/notnomoro/phpwn",
      "  /en/projects/teams-scraper",
      "  https://notnomoro.github.io/teams-scraper-wiki/",
      "  /en/projects/plano",
      "  https://github.com/notnomoro/plano",
    ],
    unknownCommand: (input) =>
      `command not found: ${input}. Type 'help' for available commands.`,
  },
  whoami: {
    role: "Offensive security",
    location: "Looking to collaborate",
  },
  status: {
    focus: "Offensive security",
    activeLabs: ["phpwn", "teams-scraper", "plano"],
    lastDeploy: "notnomoro.github.io",
    focusLabel: "Focus",
    labsLabel: "Published",
    deployLabel: "Last deploy",
  },
  skills: {
    Languages: ["C", "C#", "Python", "Rust", "Go", "JavaScript"],
    Technologies: ["Selenium", "SQLite", "HTML", "CSS", "Manifest V3", "Docker", "Astro"],
    Published: ["phpwn / php2shell", "Teams Scraper", "Plano"],
  },
  caseStudy: {
    back: "[ ← back to projects ]",
    viewRepo: "[ view repo ]",
    liveDemo: "[ live demo ]",
    problem: "Problem",
    stack: "Tech Stack",
    execution: "Execution",
    architecture: "Architecture",
    results: "Results",
    extendedNotes: "Extended Notes",
    gallery: "Screens",
  },
  opsStatus: {
    active: "active",
    completed: "completed",
    research: "research",
  },
  opsUpdated: "updated",
  notFound: {
    error: "> Error: command not found",
    home: "[ ./return_home.sh ]",
  },
  homeLink: "[ ← home ]",
};

const dictionaries: Record<Locale, SiteTranslations> = { es, en };

export function getTranslations(locale: Locale): SiteTranslations {
  return dictionaries[locale];
}
