import type { Locale } from "./locales";

export type SiteTranslations = {
  meta: {
    title: string;
    description: string;
    projectsDescription: string;
    ogImageAlt: string;
    projectsTitle: string;
    blogTitle: string;
    blogDescription: string;
    caseStudySuffix: string;
    notFoundTitle: string;
  };
  nav: {
    home: string;
    about: string;
    systems: string;
    projects: string;
    blog: string;
    ops: string;
    contact: string;
    langSwitch: string;
    menu: string;
  };
  jump: {
    label: string;
    projects: string;
    blog: string;
    about: string;
    contact: string;
  };
  blog: {
    kicker: string;
    intro: string;
    all: string;
    read: string;
    back: string;
    clear: string;
    random: string;
    empty: string;
    stamp: string;
    stampOn: string;
    prompt: string;
    copy: string;
    copied: string;
    related: string;
    otherPosts: string;
    next: string;
    prev: string;
    toc: string;
    results: string;
    filters: string;
    filesRead: string;
    footerEnd: string;
    footerUp: string;
    footerUpdated: string;
    rss: string;
    signal: string;
    seriesName: string;
    cheats: string;
    cheatTitle: string;
    cheatItems: readonly { keys: string; text: string }[];
    commands: {
      help: string;
      sudo: string;
      exit: string;
      crashed: string;
      catMiss: string;
      unknown: string;
    };
    whoami: string;
    topics: Record<"bug-bounty" | "pentest" | "hackthebox" | "privacy", string>;
    banks: Record<"topic" | "technique" | "platform" | "level", string>;
    techniques: Record<"xss" | "ssrf" | "idor" | "sqli" | "recon" | "auth" | "privesc" | "privacy", string>;
    platforms: Record<"htb" | "tryhackme" | "portswigger" | "bounty" | "lab", string>;
    levels: Record<"intro" | "medio", string>;
    searchPlaceholder: string;
    where: string;
    sort: string;
    sortRecent: string;
    sortOld: string;
    sortShort: string;
    sortIntro: string;
    hideRead: string;
    filtering: string;
    progress: string;
    randomUnread: string;
    startHere: string;
    startWhy: string;
    techniquesAz: string;
    seriesHeading: string;
    seriesPhrase: string;
    seriesPhraseBlurb: string;
    seriesCriterion: string;
    seriesCriterionBlurb: string;
    closed: string;
    glossary: string;
    suggestions: readonly string[];
    topicsWord: string;
    techsWord: string;
    lastWord: string;
    shortcuts: string;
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
  email: string;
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
    blogTitle: "Blog | Ferrán Ortega",
    blogDescription:
      "Notas de Ferrán Ortega sobre bug bounty, pentest, Hack The Box y privacidad. Sin procedimientos de ataque.",
    caseStudySuffix: "Estudio de caso",
    notFoundTitle: "404 | Comando no encontrado",
  },
  nav: {
    home: "inicio",
    about: "sobre mí",
    systems: "sistemas",
    projects: "proyectos",
    blog: "blog",
    ops: "ops",
    contact: "contacto",
    langSwitch: "EN",
    menu: "Menú",
  },
  jump: {
    label: "Ir a",
    projects: "Proyectos",
    blog: "Blog",
    about: "Sobre mí",
    contact: "Contacto",
  },
  blog: {
    kicker: "Notas",
    intro:
      "Bug bounty, pentest, Hack The Box y privacidad. Aquí va el criterio. El procedimiento de un fallo se queda en el reporte privado o en el laboratorio.",
    all: "Todo",
    read: "Leer",
    back: "Volver al blog",
    clear: "Limpiar",
    random: "Al azar",
    empty: "0 coincidencias. Ni con OSINT.",
    stamp: "Marcar",
    stampOn: "Leída ✓",
    prompt: "notnomoro:~$",
    copy: "Copiar enlace",
    copied: "ENLACE COPIADO ✓",
    related: "Relacionadas",
    otherPosts: "Otros posts",
    next: "Siguiente",
    prev: "Anterior",
    toc: "Índice",
    results: "notas",
    filters: "Filtros",
    filesRead: "expedientes leídos",
    footerEnd: "FIN DE TRANSMISIÓN",
    footerUp: "Volver arriba",
    footerUpdated: "Actualizado",
    rss: "RSS",
    signal: "SEÑAL",
    seriesName: "EN UNA FRASE",
    cheats: "?",
    cheatTitle: "Chuleta",
    cheatItems: [
      { keys: "/", text: "buscar" },
      { keys: "j k", text: "mover la selección" },
      { keys: "↑ ↓", text: "sugerencias al escribir; historial si es un comando" },
      { keys: "enter", text: "abrir la nota" },
      { keys: "esc", text: "cerrar la chuleta, o limpiar" },
      { keys: "?", text: "esta chuleta" },
    ],
    commands: {
      help: "help      lista de comandos\nls        lista de notas\ncat idor  abre la nota\nrandom    una no leída\nclear     limpia filtros\nwhoami    quién escribe",
      sudo: "nice try",
      exit: "no hay salida, solo writeups",
      crashed: "señal perdida",
      catMiss: "no hay nota para eso",
      unknown: "no existe",
    },
    whoami: "Ciberseguridad ofensiva. Busco colaborar en proyectos nuevos.",
    topics: {
      "bug-bounty": "Bug bounty",
      pentest: "Pentest",
      hackthebox: "Hack The Box",
      privacy: "Privacidad",
    },
    banks: {
      topic: "Tema",
      technique: "Técnica",
      platform: "Plataforma",
      level: "Nivel",
    },
    techniques: {
      xss: "XSS",
      ssrf: "SSRF",
      idor: "IDOR",
      sqli: "SQLi",
      recon: "Recon",
      auth: "Auth",
      privesc: "Privilegio",
      privacy: "Datos locales",
    },
    platforms: {
      htb: "HTB",
      tryhackme: "TryHackMe",
      portswigger: "PortSwigger",
      bounty: "Programa de bug bounty",
      lab: "Laboratorio propio",
    },
    levels: {
      intro: "Intro",
      medio: "Medio",
    },
    searchPlaceholder: "busca una técnica, una plataforma o una idea (p. ej. reporte, alcance, idor)",
    where: "Dónde",
    sort: "Orden",
    sortRecent: "Más recientes",
    sortOld: "Más antiguas",
    sortShort: "Más cortas",
    sortIntro: "Intro primero",
    hideRead: "Ocultar leídas",
    filtering: "Filtrando por",
    progress: "Tu progreso",
    randomUnread: "Al azar (no leída)",
    startHere: "Empieza aquí",
    startWhy: "Primero el alcance, luego mirar, luego la sesión, y al final cómo se escribe.",
    techniquesAz: "Técnicas A–Z",
    seriesHeading: "Series",
    seriesPhrase: "En una frase",
    seriesPhraseBlurb: "Una idea, sin el procedimiento.",
    seriesCriterion: "Criterio",
    seriesCriterionBlurb: "Cómo decidir, no cómo explotar.",
    closed: "caso cerrado",
    glossary: "Glosario",
    suggestions: ["recon", "reporte", "alcance"],
    topicsWord: "temas",
    techsWord: "técnicas",
    lastWord: "última",
    shortcuts: "/ buscar · j k mover · enter abrir · ? chuleta",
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
      "  blog      — notas de práctica",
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
  email: "Correo",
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
    blogTitle: "Blog | Ferrán Ortega",
    blogDescription:
      "Notes by Ferrán Ortega on bug bounty, pentesting, Hack The Box, and privacy. No attack procedures.",
    caseStudySuffix: "Case Study",
    notFoundTitle: "404 | Command Not Found",
  },
  nav: {
    home: "home",
    about: "about",
    systems: "systems",
    projects: "projects",
    blog: "blog",
    ops: "ops",
    contact: "contact",
    langSwitch: "ES",
    menu: "Menu",
  },
  jump: {
    label: "Jump to",
    projects: "Projects",
    blog: "Blog",
    about: "About",
    contact: "Contact",
  },
  blog: {
    kicker: "Notes",
    intro:
      "Bug bounty, pentesting, Hack The Box, and privacy. This is the judgment. An exploit procedure stays in the private report or in the lab.",
    all: "All",
    read: "Read",
    back: "Back to the blog",
    clear: "Clear",
    random: "Random",
    empty: "0 matches. Not even with OSINT.",
    stamp: "Mark",
    stampOn: "Read ✓",
    prompt: "notnomoro:~$",
    copy: "Copy link",
    copied: "LINK COPIED ✓",
    related: "Related",
    otherPosts: "Other posts",
    next: "Next",
    prev: "Previous",
    toc: "Index",
    results: "notes",
    filters: "Filters",
    filesRead: "files read",
    footerEnd: "END OF TRANSMISSION",
    footerUp: "Back to top",
    footerUpdated: "Updated",
    rss: "RSS",
    signal: "SIGNAL",
    seriesName: "IN ONE SENTENCE",
    cheats: "?",
    cheatTitle: "Cheat sheet",
    cheatItems: [
      { keys: "/", text: "search" },
      { keys: "j k", text: "move the selection" },
      { keys: "↑ ↓", text: "suggestions while typing; history if it is a command" },
      { keys: "enter", text: "open the note" },
      { keys: "esc", text: "close the sheet, or clear" },
      { keys: "?", text: "this sheet" },
    ],
    commands: {
      help: "help      list commands\nls        list notes\ncat idor  open the note\nrandom    an unread one\nclear     clear filters\nwhoami    who writes",
      sudo: "nice try",
      exit: "there is no exit, only writeups",
      crashed: "signal lost",
      catMiss: "no note for that",
      unknown: "not found",
    },
    whoami: "Offensive security. Looking to collaborate on new projects.",
    topics: {
      "bug-bounty": "Bug bounty",
      pentest: "Pentest",
      hackthebox: "Hack The Box",
      privacy: "Privacy",
    },
    banks: {
      topic: "Topic",
      technique: "Technique",
      platform: "Platform",
      level: "Level",
    },
    techniques: {
      xss: "XSS",
      ssrf: "SSRF",
      idor: "IDOR",
      sqli: "SQLi",
      recon: "Recon",
      auth: "Auth",
      privesc: "Privilege",
      privacy: "Local data",
    },
    platforms: {
      htb: "HTB",
      tryhackme: "TryHackMe",
      portswigger: "PortSwigger",
      bounty: "Bug bounty program",
      lab: "Own lab",
    },
    levels: {
      intro: "Intro",
      medio: "Medium",
    },
    searchPlaceholder: "search a technique, a platform, or an idea (e.g. report, scope, idor)",
    where: "Where",
    sort: "Sort",
    sortRecent: "Newest",
    sortOld: "Oldest",
    sortShort: "Shortest",
    sortIntro: "Intro first",
    hideRead: "Hide read",
    filtering: "Filtering by",
    progress: "Your progress",
    randomUnread: "Random (unread)",
    startHere: "Start here",
    startWhy: "Scope first, then looking, then the session, and finally how a report is written.",
    techniquesAz: "Techniques A–Z",
    seriesHeading: "Series",
    seriesPhrase: "In one sentence",
    seriesPhraseBlurb: "One idea, without the procedure.",
    seriesCriterion: "Judgment",
    seriesCriterionBlurb: "How to decide, not how to exploit.",
    closed: "case closed",
    glossary: "Glossary",
    suggestions: ["recon", "report", "scope"],
    topicsWord: "topics",
    techsWord: "techniques",
    lastWord: "latest",
    shortcuts: "/ search · j k move · enter open · ? cheat sheet",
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
      "  blog      — practice notes",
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
  email: "Email",
};

export const ru: SiteTranslations = {
  meta: {
    title: "Ferrán Ortega | Наступательная безопасность",
    description:
      "Ferrán Ortega. Наступательная безопасность, phpwn (php2shell), Teams Scraper и Plano — расширение, которое убирает рекламу YouTube.",
    projectsDescription:
      "phpwn, Teams Scraper и Plano: публичные инструменты Ferrán Ortega.",
    ogImageAlt: "Ferrán Ortega, наступательная безопасность",
    projectsTitle: "Проекты | Ferrán Ortega",
    blogTitle: "Блог | Ferrán Ortega",
    blogDescription:
      "Заметки Ferrán Ortega о bug bounty, пентесте, Hack The Box и приватности. Без процедур атаки.",
    caseStudySuffix: "Разбор",
    notFoundTitle: "404 | Команда не найдена",
  },
  nav: {
    home: "начало",
    about: "обо мне",
    systems: "системы",
    projects: "проекты",
    blog: "блог",
    ops: "ops",
    contact: "контакт",
    langSwitch: "ES",
    menu: "Меню",
  },
  jump: {
    label: "Перейти",
    projects: "Проекты",
    blog: "Блог",
    about: "Обо мне",
    contact: "Контакт",
  },
  blog: {
    kicker: "Заметки",
    intro:
      "Bug bounty, пентест, Hack The Box и приватность. Здесь — суждение. Процедура уязвимости остаётся в закрытом отчёте или в лаборатории.",
    all: "Все",
    read: "Читать",
    back: "Назад в блог",
    clear: "Очистить",
    random: "Случайная",
    empty: "0 совпадений. Даже с OSINT.",
    stamp: "Отметить",
    stampOn: "Прочитано ✓",
    prompt: "notnomoro:~$",
    copy: "Копировать ссылку",
    copied: "ССЫЛКА СКОПИРОВАНА ✓",
    related: "Связанные",
    otherPosts: "Другие посты",
    next: "Дальше",
    prev: "Назад",
    toc: "Содержание",
    results: "заметок",
    filters: "Фильтры",
    filesRead: "дел прочитано",
    footerEnd: "КОНЕЦ ПЕРЕДАЧИ",
    footerUp: "Наверх",
    footerUpdated: "Обновлено",
    rss: "RSS",
    signal: "СИГНАЛ",
    seriesName: "ОДНОЙ ФРАЗОЙ",
    cheats: "?",
    cheatTitle: "Шпаргалка",
    cheatItems: [
      { keys: "/", text: "поиск" },
      { keys: "j k", text: "двигать выбор" },
      { keys: "↑ ↓", text: "подсказки при наборе; история, если это команда" },
      { keys: "enter", text: "открыть заметку" },
      { keys: "esc", text: "закрыть шпаргалку или очистить" },
      { keys: "?", text: "эта шпаргалка" },
    ],
    commands: {
      help: "help      список команд\nls        список заметок\ncat idor  открыть заметку\nrandom    непрочитанная\nclear     сбросить фильтры\nwhoami    кто пишет",
      sudo: "nice try",
      exit: "выхода нет, только разборы",
      crashed: "сигнал потерян",
      catMiss: "такой заметки нет",
      unknown: "не существует",
    },
    whoami: "Наступательная безопасность. Ищу совместные проекты.",
    topics: {
      "bug-bounty": "Bug bounty",
      pentest: "Пентест",
      hackthebox: "Hack The Box",
      privacy: "Приватность",
    },
    banks: {
      topic: "Тема",
      technique: "Техника",
      platform: "Площадка",
      level: "Уровень",
    },
    techniques: {
      xss: "XSS",
      ssrf: "SSRF",
      idor: "IDOR",
      sqli: "SQLi",
      recon: "Разведка",
      auth: "Аутентификация",
      privesc: "Привилегии",
      privacy: "Локальные данные",
    },
    platforms: {
      htb: "HTB",
      tryhackme: "TryHackMe",
      portswigger: "PortSwigger",
      bounty: "Программа bug bounty",
      lab: "Своя лаборатория",
    },
    levels: {
      intro: "Введение",
      medio: "Средний",
    },
    searchPlaceholder: "техника, площадка или идея (например отчёт, скоуп, idor)",
    where: "Где",
    sort: "Порядок",
    sortRecent: "Сначала новые",
    sortOld: "Сначала старые",
    sortShort: "Сначала короткие",
    sortIntro: "Сначала введение",
    hideRead: "Скрыть прочитанные",
    filtering: "Фильтр",
    progress: "Твой прогресс",
    randomUnread: "Случайная (непрочитанная)",
    startHere: "Начни здесь",
    startWhy: "Сначала скоуп, потом наблюдение, потом сессия, и в конце — как пишется отчёт.",
    techniquesAz: "Техники А–Я",
    seriesHeading: "Серии",
    seriesPhrase: "Одной фразой",
    seriesPhraseBlurb: "Одна идея, без процедуры.",
    seriesCriterion: "Суждение",
    seriesCriterionBlurb: "Как решать, а не как эксплуатировать.",
    closed: "дело закрыто",
    glossary: "Глоссарий",
    suggestions: ["recon", "отчёт", "скоуп"],
    topicsWord: "темы",
    techsWord: "техники",
    lastWord: "последняя",
    shortcuts: "/ поиск · j k движение · enter открыть · ? шпаргалка",
  },
  sections: {
    systems: {
      title: "Системы и потоки",
      intro:
        "Продакшен-инфраструктура, пайплайны автоматизации и рабочие потоки — слой, где сервисы встречаются с настоящими ограничениями деплоя.",
    },
    projects: {
      title: "Проекты",
    },
    ops: {
      title: "Текущие операции",
      intro:
        "Активные лаборатории, исследования по безопасности и непрерывное обучение — доказательство, что терминал всё ещё запущен.",
    },
  },
  bio: "Наступательная безопасность. Ищу совместные проекты.",
  terminal: {
    bootSequence: [
      "> Ferrán Ortega",
      "> Наступательная безопасность",
      "> phpwn (php2shell), teams-scraper, plano",
    ],
    logs: [],
    help: [
      "Доступные команды:",
      "  help      — список команд",
      "  status    — над чем я работаю",
      "  whoami    — имя и фокус",
      "  skills    — навыки по группам",
      "  projects  — избранные разборы",
      "  blog      — заметки с практики",
      "  clear     — очистить терминал",
    ],
    projectsList: [
      "Опубликовано:",
      "  /ru/projects/phpwn",
      "  https://github.com/notnomoro/phpwn",
      "  /ru/projects/teams-scraper",
      "  https://notnomoro.github.io/teams-scraper-wiki/",
      "  /ru/projects/plano",
      "  https://github.com/notnomoro/plano",
    ],
    unknownCommand: (input) =>
      `команда не найдена: ${input}. Напиши help, чтобы увидеть команды.`,
  },
  whoami: {
    role: "Наступательная безопасность",
    location: "Ищу сотрудничество",
  },
  status: {
    focus: "Наступательная безопасность",
    activeLabs: ["phpwn", "teams-scraper", "plano"],
    lastDeploy: "notnomoro.github.io",
    focusLabel: "Фокус",
    labsLabel: "Опубликовано",
    deployLabel: "Последний деплой",
  },
  skills: {
    Языки: ["C", "C#", "Python", "Rust", "Go", "JavaScript"],
    Технологии: ["Selenium", "SQLite", "HTML", "CSS", "Manifest V3", "Docker", "Astro"],
    Опубликовано: ["phpwn / php2shell", "Teams Scraper", "Plano"],
  },
  caseStudy: {
    back: "[ ← назад к проектам ]",
    viewRepo: "[ репозиторий ]",
    liveDemo: "[ живое демо ]",
    problem: "Проблема",
    stack: "Стек",
    execution: "Выполнение",
    architecture: "Архитектура",
    results: "Результаты",
    extendedNotes: "Подробные заметки",
    gallery: "Снимки",
  },
  opsStatus: {
    active: "активно",
    completed: "завершено",
    research: "исследование",
  },
  opsUpdated: "обновлено",
  notFound: {
    error: "> Ошибка: команда не найдена",
    home: "[ ./return_home.sh ]",
  },
  homeLink: "[ ← начало ]",
  email: "Почта",
};

const dictionaries: Record<Locale, SiteTranslations> = { es, en, ru };

export function getTranslations(locale: Locale): SiteTranslations {
  return dictionaries[locale];
}
