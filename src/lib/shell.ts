import { getLocalizedPath, say, type Locale } from "../i18n/locales";
import { ACHIEVEMENTS, achievementLabel, exportSave, importSave, pushHistory, rankLabel, rankOf, setSetting, xpBar, type Save } from "./game";
import { glossary } from "./glossary";

export type ShellPost = {
  slug: string;
  href: string;
  title: string;
  summary: string;
  techniques: string[];
  date: string;
  number: number;
  reading: string;
  words?: number;
};

export type ShellResult = {
  output: string;
  href?: string;
  clear?: boolean;
  crash?: boolean;
  chomp?: boolean;
  random?: boolean;
  vim?: boolean;
};

const VERBS = [
  "help", "ls", "cat", "random", "clear", "whoami", "sudo", "exit", "rm", "cd", "grep",
  "history", "man", "tree", "date", "progress", "achievements", "save", "load", "theme",
  "sound", "hack", "ping", "coffee", "vim", "hola", "hello", "matrix", "fortune", "cowsay",
  "cal", "uptime", "neofetch", "speedrun",
];

let vim = false;
let exits = 0;

const FORTUNES = [
  "Parar también es un resultado.",
  "El reporte se queda el cómo. El blog se queda el criterio.",
  "Si dudas, no está en el alcance.",
  "Stopping is also a result.",
];

function wordsOf(post: ShellPost) {
  if (post.words) return post.words;
  const n = Number(post.reading.replace(/[^\d]/g, "")) || 1;
  return post.reading.includes("min") ? n * 200 : Math.round((n / 60) * 200);
}

function findPost(posts: ShellPost[], arg: string) {
  const needle = arg.trim().toLowerCase();
  if (!needle) return undefined;
  return (
    posts.find((post) => post.slug === needle) ??
    posts.find((post) => post.techniques.some((tech) => tech === needle)) ??
    posts.find((post) => post.title.toLowerCase().includes(needle))
  );
}

function suggest(verb: string) {
  const near = VERBS.find((item) => item.startsWith(verb.slice(0, 2)) || verb.startsWith(item.slice(0, 2)));
  return near ? `¿Quisiste decir: ${near}?` : "¿Quisiste decir: aprender?";
}

export function commandVerb(raw: string): { verb: string; arg: string } | null {
  const line = raw.trim().toLowerCase().replace(/\s+/g, " ");
  if (!line) return null;
  if (vim) return { verb: "vim-line", arg: line };
  if (line === "42") return { verb: "42", arg: "" };
  if (line === ":q") return { verb: "vim-line", arg: ":q" };
  const [verb, ...rest] = line.split(" ");
  if (verb === "rm") return { verb: "rm", arg: rest.join(" ") };
  if (!VERBS.includes(verb)) return null;
  return { verb, arg: rest.join(" ") };
}

export function complete(raw: string, posts: ShellPost[]) {
  const line = raw.trim().toLowerCase();
  const [verb, arg] = line.split(/\s+/);
  if (!arg) {
    const hit = VERBS.find((item) => item.startsWith(verb));
    return hit ? `${hit} ` : raw;
  }
  if (verb === "cat" || verb === "man") {
    const hit = posts.find((post) => post.slug.startsWith(arg) || post.techniques.some((tech) => tech.startsWith(arg)));
    if (hit) return `${verb} ${hit.slug}`;
  }
  if (verb === "theme") {
    const hit = ["noir", "superhot", "paper"].find((item) => item.startsWith(arg));
    if (hit) return `theme ${hit}`;
  }
  return raw;
}

export function execute(
  line: string,
  posts: ShellPost[],
  locale: Locale,
  save: Save,
): ShellResult {
  const trimmed = line.trim();
  if (trimmed.includes("|")) return pipe(trimmed, posts, locale);
  if (vim || trimmed === ":q") {
    if (trimmed === ":q") {
      vim = false;
      return { output: say(locale, "sales de vim. esta vez.", "you leave vim. this time.", "ты вышел из vim. на этот раз.") };
    }
    vim = true;
    return { output: say(locale, "¿cómo se sale de aquí?", "how do you quit?", "как отсюда выйти?") };
  }
  const cmd = commandVerb(trimmed);
  if (!cmd) return { output: `${say(locale, "comando no encontrado", "command not found", "команда не найдена")}: ${trimmed}. ${suggest(trimmed.split(" ")[0] ?? "")}` };
  pushHistory(trimmed);
  if (cmd.verb === "help") {
    return {
      output: [
        "help  ls  ls -la  cat  cd  grep  man  tree  date",
        "progress  achievements  save  load  theme  sound",
        "random  clear  whoami  history  fortune  neofetch",
      ].join("\n"),
    };
  }
  if (cmd.verb === "ls") {
    if (cmd.arg === "-la") {
      const rows = [...posts].sort((a, b) => a.number - b.number).map((post) => `-rw-r--r--  ${post.reading.padEnd(8)}  ${post.slug}.md`);
      rows.push("-rw-------  .secreto");
      return { output: rows.join("\n") };
    }
    const rows = [...posts].sort((a, b) => a.number - b.number).map((post) => `${post.slug}.md`);
    return { output: rows.join("\n") };
  }
  if (cmd.verb === "cat") {
    if (cmd.arg === ".secreto") return { output: "FERRAN{ls_la_ve_lo_oculto}\ntrozo-11: s" };
    const found = findPost(posts, cmd.arg);
    if (!found) return { output: say(locale, "no hay nota para eso", "no note for that", "такой заметки нет") };
    return { output: found.title, href: found.href };
  }
  if (cmd.verb === "cd") {
    if (cmd.arg === "/proyectos" || cmd.arg === "/projects" || cmd.arg === "proyectos") {
      return { output: "cd", href: getLocalizedPath(locale, "/projects") };
    }
    if (cmd.arg === "/blog" || cmd.arg === "blog" || cmd.arg === "~") return { output: "blog", href: getLocalizedPath(locale, "/blog") };
    return { output: say(locale, "ese directorio no está en el alcance", "that directory is out of scope", "этого каталога нет в скоупе") };
  }
  if (cmd.verb === "grep") {
    const q = cmd.arg.toLowerCase();
    const hits = posts.filter((post) => `${post.title} ${post.summary}`.toLowerCase().includes(q));
    return { output: hits.map((post) => `${post.slug}.md: ${post.title}`).join("\n") || say(locale, "sin coincidencias", "no matches", "нет совпадений") };
  }
  if (cmd.verb === "man") {
    const term = glossary[locale].find((item) => item.term.toLowerCase() === cmd.arg.toLowerCase());
    return { output: term ? `${term.term.toUpperCase()}(7)\n\n${term.def}` : say(locale, "no hay página de manual", "no manual entry", "нет страницы руководства") };
  }
  if (cmd.verb === "tree") {
    return { output: ["blog/", ...posts.map((post) => `  ${post.slug}.md`)].join("\n") };
  }
  if (cmd.verb === "date") return { output: new Date().toString() };
  if (cmd.verb === "progress") {
    const rank = rankOf(save.xp);
    return { output: `${rankLabel(locale, rank)}\nXP ${save.xp}  [${xpBar(save.xp)}]\nflags ${save.flags.length}/13` };
  }
  if (cmd.verb === "achievements") {
    const lines = ACHIEVEMENTS.map((item) => `${save.achievements.includes(item.id) ? "✓" : "·"} ${achievementLabel(locale, item)}`);
    return { output: lines.join("\n") };
  }
  if (cmd.verb === "history") return { output: save.history.join("\n") || "—" };
  if (cmd.verb === "save") return { output: exportSave() };
  if (cmd.verb === "load") {
    try {
      importSave(cmd.arg);
      return { output: say(locale, "partida cargada", "save loaded", "сохранение загружено") };
    } catch {
      return { output: say(locale, "ese .sav no abre", "that save does not open", "этот .sav не открывается") };
    }
  }
  if (cmd.verb === "theme") {
    if (cmd.arg === "noir" || cmd.arg === "superhot" || cmd.arg === "paper") {
      setSetting("theme", cmd.arg);
      if (cmd.arg === "superhot") setSetting("crt", false);
      return { output: cmd.arg };
    }
    if (cmd.arg === "crt") {
      setSetting("crt", true);
      return { output: "crt" };
    }
    return { output: "noir | superhot | paper | crt" };
  }
  if (cmd.verb === "sound") {
    const on = cmd.arg === "on";
    setSetting("sound", on);
    return { output: on ? "sound on" : "sound off" };
  }
  if (cmd.verb === "clear" || cmd.verb === "random") return { output: "", clear: cmd.verb === "clear", random: cmd.verb === "random", chomp: cmd.verb === "clear" };
  if (cmd.verb === "whoami") return { output: say(locale, "Ciberseguridad ofensiva. Busco colaborar en proyectos nuevos.", "Offensive security. Looking to collaborate on new projects.", "Наступательная безопасность. Ищу совместные проекты.") };
  if (cmd.verb === "sudo") {
    const stamp = new Date().toLocaleString();
    return { output: `notnomoro no está en el archivo sudoers. Este incidente será reportado.\n${stamp}` };
  }
  if (cmd.verb === "exit") {
    exits += 1;
    return { output: exits >= 3 ? say(locale, "te dije que no hay salida", "I told you there is no exit", "я же сказал: выхода нет") : say(locale, "no hay salida, solo writeups", "there is no exit, only writeups", "выхода нет, только разборы") };
  }
  if (cmd.verb === "rm") {
    if (cmd.arg === "-rf /") return { output: say(locale, "señal perdida", "signal lost", "сигнал потерян"), crash: true };
    return { output: "nice try" };
  }
  if (cmd.verb === "hack") return { output: "HACKEANDO EL MAINFRAME… 3%… 2%… 1%… esto es papeleo." };
  if (cmd.verb === "ping") return { output: cmd.arg.includes("notnomoro") ? "64 bytes from café: icmp_seq=1 ttl=43" : "pong" };
  if (cmd.verb === "coffee") return { output: "  ( )  \n   ) (   café\n  (   )" };
  if (cmd.verb === "42") return { output: say(locale, "la respuesta correcta es 43", "the right answer is 43", "правильный ответ — 43") };
  if (cmd.verb === "vim") {
    vim = true;
    return { output: say(locale, "¿cómo se sale de aquí? escribe :q", "how do you quit? type :q", "как отсюда выйти? напиши :q"), vim: true };
  }
  if (cmd.verb === "hola" || cmd.verb === "hello") return { output: say(locale, "Llegas tarde, becario. Hay 12 expedientes sobre la mesa.", "You are late, intern. There are 12 files on the desk.", "Ты опоздал, стажёр. На столе двенадцать дел.") };
  if (cmd.verb === "matrix") return { output: say(locale, "esto no es matrix. Es peor: es papeleo.", "this is not the matrix. It is worse: it is paperwork.", "это не matrix. Хуже: это бумажная работа.") };
  if (cmd.verb === "fortune") return { output: FORTUNES[Math.floor(Math.random() * FORTUNES.length)] };
  if (cmd.verb === "cowsay") return { output: `  ${cmd.arg || "alcance"}\n   \\   ^__^\n    \\  (oo)\\_______\n       (__)\\       )\\/\\\n           ||----w |` };
  if (cmd.verb === "cal") {
    const days = new Set(posts.map((post) => post.date.slice(8)));
    return { output: `2026-12  ${[...days].sort().map((day) => `${day}●`).join(" ")}` };
  }
  if (cmd.verb === "uptime") return { output: say(locale, "el blog lleva abierto desde 2026-11-12", "the blog has been up since 2026-11-12", "блог открыт с 2026-11-12") };
  if (cmd.verb === "neofetch") {
    const rank = rankOf(save.xp);
    return { output: `notnomoro\nastro · plex mono · ${posts.length} notas\n${rankLabel(locale, rank)}` };
  }
  if (cmd.verb === "speedrun") return { output: cmd.arg === "reset" ? "00:00.000" : "SPEEDRUN listo. El reloj corre en /flags." };
  return { output: suggest(cmd.verb) };
}

function pipe(line: string, posts: ShellPost[], locale: Locale): ShellResult {
  const [left, right] = line.split("|").map((part) => part.trim());
  const leftCmd = commandVerb(left);
  if (!leftCmd || !right) return { output: say(locale, "tubería rota", "broken pipe", "труба сломана") };
  if (leftCmd.verb === "ls" && right.startsWith("grep")) {
    const q = right.replace(/^grep\s+/, "").toLowerCase();
    const hits = posts.filter((post) => post.slug.includes(q) || post.title.toLowerCase().includes(q) || post.techniques.some((tech) => tech.includes(q)));
    return { output: hits.map((post) => post.slug).join("\n") || "—" };
  }
  if (leftCmd.verb === "cat" && right.startsWith("wc")) {
    const post = findPost(posts, leftCmd.arg);
    if (!post) return { output: "0" };
    return { output: String(wordsOf(post)) };
  }
  return { output: say(locale, "esa tubería no existe", "that pipe does not exist", "такой трубы нет") };
}
