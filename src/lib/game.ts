export const SAVE_KEY = "ferran.save.v1";
export const READ_KEY = "notnomoro-blog-read";

export type Difficulty = "becario" | "normal" | "veterano";
export type ThemeName = "noir" | "superhot" | "paper";
export type CursorStyle = "mira" | "default" | "gold";

export type Settings = {
  anim: number;
  crt: boolean;
  sound: boolean;
  narrator: boolean;
  difficulty: Difficulty;
  theme: ThemeName;
  themeLock: boolean;
  cursor: CursorStyle;
  flashlight: boolean;
  largeText: boolean;
  contrast: boolean;
  plainFont: boolean;
};

export type Score = { initials: string; score: number; label: string };

export type Save = {
  version: 1;
  xp: number;
  read: string[];
  achievements: string[];
  inventory: string[];
  flags: number[];
  streak: { count: number; last: string };
  bytes: number;
  notes: Record<string, string>;
  highscores: Score[];
  settings: Settings;
  caseId: string;
  days: string[];
  randoms: number;
  started: boolean;
  booted: boolean;
  ngplus: boolean;
  hat: boolean;
  checkpoints: Record<string, string>;
  history: string[];
  hints: Record<string, number>;
  route: string[];
  hard: string[];
  openedDay: { day: string; slugs: string[] };
  dwell: Record<string, number>;
};

export type Rank = { xp: number; id: string; es: string; en: string; prompt: string };

export const RANKS: Rank[] = [
  { xp: 0, id: "becario", es: "Becario de guardia", en: "Duty intern", prompt: "becario" },
  { xp: 50, id: "rastreador", es: "Rastreador de pistas", en: "Clue tracker", prompt: "rastreador" },
  { xp: 150, id: "analista", es: "Analista de expedientes", en: "Case analyst", prompt: "analista" },
  { xp: 300, id: "cazador", es: "Cazador de bugs", en: "Bug hunter", prompt: "cazador" },
  { xp: 600, id: "detective", es: "Detective del alcance", en: "Scope detective", prompt: "detective" },
  { xp: 1000, id: "fantasma", es: "Fantasma del SOC", en: "SOC ghost", prompt: "fantasma" },
  { xp: 1337, id: "leyenda", es: "Leyenda", en: "Legend", prompt: "root" },
];

export const ACHIEVEMENTS: { id: string; es: string; en: string; hint: string; hintEn: string }[] = [
  { id: "first", es: "Primer expediente", en: "First file", hint: "Lee una nota.", hintEn: "Read one note." },
  { id: "night", es: "Noctámbulo", en: "Night owl", hint: "Lee entre medianoche y las cinco.", hintEn: "Read between midnight and five." },
  { id: "all", es: "Completista", en: "Completionist", hint: "Lee las doce notas.", hintEn: "Read all twelve notes." },
  { id: "library", es: "Ratón de biblioteca", en: "Library mouse", hint: "Abre cinco notas en un día.", hintEn: "Open five notes in one day." },
  { id: "source", es: "Lector de código fuente", en: "Source reader", hint: "Encuentra la flag del HTML.", hintEn: "Find the HTML flag." },
  { id: "console", es: "Curioso de consola", en: "Console curious", hint: "Escribe help() en la consola.", hintEn: "Type help() in the console." },
  { id: "moth", es: "Depurador literal", en: "Literal debugger", hint: "Aplasta a la polilla.", hintEn: "Swat the moth." },
  { id: "lost", es: "Tú no deberías estar aquí", en: "You should not be here", hint: "Visita la 404.", hintEn: "Visit the 404." },
  { id: "veteran", es: "Perro viejo", en: "Old hand", hint: "Vuelve siete días distintos.", hintEn: "Come back on seven different days." },
  { id: "random", es: "Al azar total", en: "Pure chance", hint: "Pulsa Al azar diez veces.", hintEn: "Hit Random ten times." },
  { id: "poly", es: "Políglota", en: "Polyglot", hint: "Cambia de idioma y vuelve.", hintEn: "Switch language and come back." },
  { id: "keys", es: "Sin ratón", en: "No mouse", hint: "Abre una nota con j, k y enter.", hintEn: "Open a note with j, k, and enter." },
  { id: "fast", es: "Lector veloz", en: "Speed reader", hint: "Termina una nota antes del estimado.", hintEn: "Finish a note under the estimate." },
  { id: "patient", es: "Paciencia de detective", en: "Detective patience", hint: "Quédate cinco minutos en una nota.", hintEn: "Stay five minutes on one note." },
  { id: "print", es: "Impresión digital", en: "Printed file", hint: "Imprime un expediente.", hintEn: "Print a file." },
  { id: "scope", es: "Alcance respetado", en: "Scope respected", hint: "Lee Parar es parte del trabajo hasta el final.", hintEn: "Read Stopping is part of the work to the end." },
];

const bus = new EventTarget();
let checking = false;

const defaultSettings = (): Settings => ({
  anim: 80,
  crt: false,
  sound: false,
  narrator: true,
  difficulty: "normal",
  theme: "noir",
  themeLock: false,
  cursor: "default",
  flashlight: false,
  largeText: false,
  contrast: false,
  plainFont: false,
});

function today() {
  return new Date().toISOString().slice(0, 10);
}

function caseId() {
  const n = Math.floor(Math.random() * 9000 + 1000);
  const tail = Math.floor(Math.random() * 0xfff).toString(16).toUpperCase().padStart(3, "0");
  return `${n}-A${tail}`;
}

function empty(): Save {
  return {
    version: 1,
    xp: 0,
    read: [],
    achievements: [],
    inventory: [],
    flags: [],
    streak: { count: 0, last: "" },
    bytes: 0,
    notes: {},
    highscores: [],
    settings: defaultSettings(),
    caseId: caseId(),
    days: [],
    randoms: 0,
    started: false,
    booted: false,
    ngplus: false,
    hat: false,
    checkpoints: {},
    history: [],
    hints: {},
    route: [],
    hard: [],
    openedDay: { day: today(), slugs: [] },
    dwell: {},
  };
}

function mergeRead(save: Save) {
  try {
    const raw = localStorage.getItem(READ_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    if (Array.isArray(parsed)) {
      parsed.forEach((slug) => {
        if (typeof slug === "string" && !save.read.includes(slug)) save.read.push(slug);
      });
    }
  } catch {
    /* keep the save list */
  }
}

export function load(): Save {
  if (typeof localStorage === "undefined") return empty();
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    const parsed = raw ? (JSON.parse(raw) as Partial<Save>) : null;
    const save = { ...empty(), ...(parsed ?? {}), settings: { ...defaultSettings(), ...(parsed?.settings ?? {}) } };
    if (!parsed) mergeRead(save);
    else mergeRead(save);
    return save;
  } catch {
    return empty();
  }
}

export function write(save: Save) {
  localStorage.setItem(SAVE_KEY, JSON.stringify(save));
  localStorage.setItem(READ_KEY, JSON.stringify(save.read));
  applySettings(save);
}

export function rankOf(xp: number): Rank {
  return [...RANKS].reverse().find((rank) => xp >= rank.xp) ?? RANKS[0];
}

export function rankProgress(xp: number) {
  const current = rankOf(xp);
  const next = RANKS[RANKS.indexOf(current) + 1];
  if (!next) return 1;
  return Math.min(1, (xp - current.xp) / (next.xp - current.xp));
}

export function emit(type: string, detail?: unknown) {
  bus.dispatchEvent(new CustomEvent(type, { detail }));
  if (checking) return;
  checking = true;
  try {
    evaluate();
  } finally {
    checking = false;
  }
}

export function onGame(type: string, fn: (detail: unknown) => void) {
  const handler = (event: Event) => fn((event as CustomEvent).detail);
  bus.addEventListener(type, handler);
  return () => bus.removeEventListener(type, handler);
}

export function scream() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event("skull-bite"));
}

function grant(save: Save, id: string) {
  if (save.achievements.includes(id)) return;
  save.achievements.push(id);
  save.xp += 20;
  save.bytes += 7;
  write(save);
  emit("achievement", { id });
  scream();
}

function touchDay(save: Save) {
  const day = today();
  if (!save.days.includes(day)) save.days.push(day);
  if (save.streak.last === day) return;
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  save.streak.count = save.streak.last === yesterday ? save.streak.count + 1 : 1;
  save.streak.last = day;
  save.xp += 10;
}

export function markRead(slug: string) {
  const save = load();
  const fresh = !save.read.includes(slug);
  if (fresh) {
    save.read.push(slug);
    save.xp += 25;
    save.bytes += 13;
    if (!save.inventory.includes("lupa") && save.read.length >= 3) save.inventory.push("lupa");
    if (save.read.length >= 5) {
      localStorage.setItem("pista_9", "FERRAN{cinco_notas_abren_el_cajon} trozo-9: c");
    }
  }
  touchDay(save);
  write(save);
  emit("read", { slug, fresh });
}

export function noteOpen(slug: string) {
  const save = load();
  if (save.openedDay.day !== today()) save.openedDay = { day: today(), slugs: [] };
  if (!save.openedDay.slugs.includes(slug)) save.openedDay.slugs.push(slug);
  write(save);
  emit("visit", { slug });
}

export function addXp(amount: number, reason: string) {
  const save = load();
  save.xp += amount;
  save.bytes += Math.max(1, Math.round(amount / 5));
  write(save);
  emit("xp", { amount, reason });
}

export function redeemFlag(index: number) {
  const save = load();
  if (save.flags.includes(index)) return false;
  save.flags.push(index);
  save.xp += 40;
  save.bytes += 20;
  if (index === 0 && !save.inventory.includes("llave")) save.inventory.push("llave");
  write(save);
  emit("flag", { index });
  return true;
}

export function pushHistory(line: string) {
  const save = load();
  save.history = [...save.history, line].slice(-40);
  write(save);
}

export function setSetting<K extends keyof Settings>(key: K, value: Settings[K]) {
  const save = load();
  save.settings[key] = value;
  if (key === "theme") save.settings.themeLock = true;
  write(save);
  emit("settings", save.settings);
}

export function wipeSave() {
  const fresh = empty();
  fresh.booted = true;
  fresh.started = true;
  write(fresh);
  localStorage.removeItem("pista_9");
  emit("wipe", {});
}

export function exportSave() {
  const save = load();
  const bytes = new TextEncoder().encode(JSON.stringify(save));
  let binary = "";
  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte);
  });
  return btoa(binary);
}

export function importSave(raw: string) {
  const binary = atob(raw.trim());
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
  const parsed = JSON.parse(new TextDecoder().decode(bytes)) as Save;
  if (parsed.version !== 1) throw new Error("version");
  write({ ...empty(), ...parsed, settings: { ...defaultSettings(), ...parsed.settings } });
  emit("load", {});
}

export function applySettings(save = load()) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  const light = window.matchMedia("(prefers-color-scheme: light)").matches;
  const theme = !save.settings.themeLock && light ? "paper" : save.settings.theme;
  root.dataset.theme = theme;
  root.dataset.cursor = save.hat ? "gold" : save.settings.cursor;
  root.dataset.crt = save.settings.crt ? "1" : "0";
  root.dataset.difficulty = save.settings.difficulty;
  root.dataset.flashlight = save.settings.flashlight ? "1" : "0";
  root.dataset.large = save.settings.largeText ? "1" : "0";
  root.dataset.contrast = save.settings.contrast ? "1" : "0";
  root.dataset.plain = save.settings.plainFont ? "1" : "0";
  root.dataset.hat = save.hat ? "1" : "0";
  root.dataset.ng = save.ngplus ? "1" : "0";
  root.style.setProperty("--anim", String(save.settings.anim / 100));
  const hour = new Date().getHours();
  root.dataset.shift = hour < 6 ? "night" : hour < 18 ? "day" : "dusk";
}

export function unlock(id: string) {
  grant(load(), id);
}

function evaluate() {
  const save = load();
  const before = save.achievements.length;
  const hour = new Date().getHours();
  if (save.read.length >= 1) grant(save, "first");
  if (save.read.length >= 12) grant(save, "all");
  if (hour < 5 && save.read.length >= 1) grant(save, "night");
  if (save.openedDay.slugs.length >= 5) grant(save, "library");
  if (save.flags.includes(0)) grant(save, "source");
  if (save.days.length >= 7) grant(save, "veteran");
  if (save.randoms >= 10) grant(save, "random");
  if (save.flags.length >= 13 && !save.ngplus) {
    save.ngplus = true;
    save.settings.theme = "superhot";
    save.settings.themeLock = true;
    write(save);
  }
  if (save.achievements.length !== before) write(load());
}

export function xpBar(xp: number) {
  const filled = Math.round(rankProgress(xp) * 10);
  return `${"█".repeat(filled)}${"░".repeat(10 - filled)}`;
}
