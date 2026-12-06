import type { Locale } from "./locales";

export type SiteTranslations = {
  meta: {
    title: string;
    description: string;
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
    title: "Ferrán Ortega",
    description:
      "Ciberseguridad ofensiva. Teams Scraper, YouTube Clean, phpwn y the eyes chico.",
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
      "> teams-scraper, youtube-clean, phpwn, the eyes chico",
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
      "  /projects/the-eyes-chico",
      "  /projects/teams-scraper",
      "  /projects/youtube-clean",
      "  /projects/phpwn",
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
    activeLabs: ["teams-scraper", "youtube-clean", "phpwn", "the eyes chico"],
    lastDeploy: "notnomoro.github.io",
    focusLabel: "Foco",
    labsLabel: "Publicado",
    deployLabel: "Último deploy",
  },
  skills: {
    Lenguajes: ["Python", "JavaScript"],
    Publicado: ["Teams Scraper", "YouTube Clean", "phpwn", "the eyes chico"],
    Herramientas: ["Selenium", "Extensiones de navegador", "Git"],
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
    title: "Ferrán Ortega",
    description:
      "Offensive security. Teams Scraper, YouTube Clean, phpwn, and the eyes chico.",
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
      "> teams-scraper, youtube-clean, phpwn, the eyes chico",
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
      "  /en/projects/the-eyes-chico",
      "  /en/projects/teams-scraper",
      "  /en/projects/youtube-clean",
      "  /en/projects/phpwn",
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
    activeLabs: ["teams-scraper", "youtube-clean", "phpwn", "the eyes chico"],
    lastDeploy: "notnomoro.github.io",
    focusLabel: "Focus",
    labsLabel: "Published",
    deployLabel: "Last deploy",
  },
  skills: {
    Languages: ["Python", "JavaScript"],
    Published: ["Teams Scraper", "YouTube Clean", "phpwn", "the eyes chico"],
    Tools: ["Selenium", "Browser extensions", "Git"],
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
