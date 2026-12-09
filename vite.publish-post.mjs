import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const TOPICS = new Set(["bug-bounty", "pentest", "hackthebox", "privacy"]);
const TECHNIQUES = new Set(["xss", "ssrf", "idor", "sqli", "recon", "auth", "privesc", "privacy"]);
const PLATFORMS = new Set(["htb", "tryhackme", "portswigger", "bounty", "lab"]);
const LEVELS = new Set(["intro", "medio"]);
const MAX = 250_000;

function unquote(value) {
  const trimmed = value.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"') && trimmed.length >= 2) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'") && trimmed.length >= 2)
  ) {
    return trimmed.slice(1, -1);
  }
  return trimmed;
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > MAX) {
        reject(Object.assign(new Error("size"), { code: "size" }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

function slugName(name) {
  const base = String(name).replace(/\\/g, "/").split("/").pop() ?? "";
  const stem = base.replace(/\.(md|markdown)$/i, "");
  const slug = stem
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
  return slug ? `${slug}.md` : "";
}

function parseFront(source) {
  const text = source.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
  if (!text.startsWith("---\n")) return null;
  const end = text.indexOf("\n---", 3);
  if (end < 0) return null;
  const data = {};
  for (const line of text.slice(4, end).split("\n")) {
    const match = /^([A-Za-z0-9_-]+):\s*(.*)$/.exec(line);
    if (!match) continue;
    data[match[1]] = unquote(match[2] ?? "");
  }
  return { text, end, data, body: text.slice(end + 4).trim() };
}

function techniquesOf(value) {
  const trimmed = value.trim();
  if (!trimmed.startsWith("[") || !trimmed.endsWith("]")) return null;
  return trimmed
    .slice(1, -1)
    .split(",")
    .map((item) => unquote(item))
    .filter(Boolean);
}

function nextOrder(dir) {
  let max = 0;
  for (const name of fs.readdirSync(dir)) {
    if (!name.endsWith(".md") && !name.endsWith(".mdx")) continue;
    const text = fs.readFileSync(path.join(dir, name), "utf8");
    const match = /^order:\s*(\d+)\s*$/m.exec(text);
    if (match) max = Math.max(max, Number(match[1]));
  }
  return max + 1;
}

function send(res, status, payload) {
  res.statusCode = status;
  res.setHeader("content-type", "application/json; charset=utf-8");
  res.end(JSON.stringify(payload));
}

function publishHandler(server) {
  return function handle(req, res, next) {
    const url = String(req.originalUrl || req.url || "").split("?")[0];
    if (url !== "/api/publish-post") {
      next();
      return;
    }
    if (req.method !== "POST") {
      send(res, 405, { error: "method" });
      return;
    }
    void savePost(server, req, res);
  };
}

async function savePost(server, req, res) {
  const root = server.config?.root || process.cwd();
  try {
    const raw = await readBody(req);
    const payload = JSON.parse(raw);
    const locale = payload.locale === "en" || payload.locale === "ru" || payload.locale === "es" ? payload.locale : "";
    const msg = (es, en, ru) => (locale === "ru" ? ru : locale === "en" ? en : es);
    if (!locale) {
      send(res, 400, { error: "locale" });
      return;
    }
    const filename = slugName(payload.name ?? "");
    const source = typeof payload.source === "string" ? payload.source : "";
    if (!filename || !source.trim()) {
      send(res, 400, { error: msg("El archivo necesita nombre y texto.", "The file needs a name and some text.", "Файлу нужны имя и текст.") });
      return;
    }
    const parsed = parseFront(source);
    if (!parsed) {
      send(res, 400, {
        error: msg(
          "La nota necesita metadatos entre líneas ---.",
          "The note needs frontmatter between --- lines.",
          "Заметке нужны метаданные между строками ---.",
        ),
      });
      return;
    }
    const missing = [];
    if (!parsed.data.title) missing.push("title");
    if (!parsed.data.summary) missing.push("summary");
    if (!TOPICS.has(parsed.data.topic)) missing.push("topic");
    if (!PLATFORMS.has(parsed.data.platform)) missing.push("platform");
    if (!LEVELS.has(parsed.data.level)) missing.push("level");
    const techniques = techniquesOf(parsed.data.techniques ?? "");
    if (!techniques || !techniques.length || techniques.some((item) => !TECHNIQUES.has(item))) missing.push("techniques");
    if (parsed.data.series && parsed.data.series !== "en-una-frase") missing.push("series");
    if (!parsed.body) missing.push("body");
    if (missing.length) {
      send(res, 400, {
        error: msg(
          `Falta o no vale: ${missing.join(", ")}.`,
          `Missing or invalid: ${missing.join(", ")}.`,
          `Не хватает или неверно: ${missing.join(", ")}.`,
        ),
      });
      return;
    }
    const dir = path.resolve(root, "src", "content", "posts", locale);
    const filePath = path.resolve(dir, filename);
    if (!filePath.startsWith(dir + path.sep)) {
      send(res, 400, { error: msg("Nombre de archivo no válido.", "Bad file name.", "Негодное имя файла.") });
      return;
    }
    if (fs.existsSync(filePath)) {
      send(res, 409, {
        error: msg(
          `${filename} ya está en la carpeta.`,
          `${filename} is already in the folder.`,
          `${filename} уже лежит в папке.`,
        ),
      });
      return;
    }
    const extras = [];
    if (!/^order:\s*\d+\s*$/m.test(parsed.text)) extras.push(`order: ${nextOrder(dir)}`);
    if (!parsed.data.date) extras.push(`date: ${new Date().toISOString().slice(0, 10)}`);
    const finalSource = extras.length
      ? `${parsed.text.slice(0, parsed.end)}\n${extras.join("\n")}${parsed.text.slice(parsed.end)}`
      : parsed.text;
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(filePath, finalSource.endsWith("\n") ? finalSource : `${finalSource}\n`, "utf8");
    try {
      const instanceUrl = pathToFileURL(path.join(root, "node_modules/astro/dist/content/instance.js")).href;
      // Hidden from Vite's import analysis so this hits the running content layer.
      const load = new Function("specifier", "return import(specifier)");
      const { globalContentLayer } = await load(instanceUrl);
      await globalContentLayer.get()?.sync();
    } catch (error) {
      console.error(error);
    }
    const slug = filename.replace(/\.md$/, "");
    send(res, 200, {
      ok: true,
      file: `${locale}/${filename}`,
      href: locale === "es" ? `/blog/${slug}` : `/${locale}/blog/${slug}`,
    });
  } catch (error) {
    console.error(error);
    const tooBig = error && error.code === "size";
    send(res, tooBig ? 413 : 400, {
      error: tooBig ? "Más de 200 KB." : "No pude guardar el archivo.",
    });
  }
}

export function publishPostIntegration() {
  return {
    name: "publish-post",
    hooks: {
      "astro:server:setup": ({ server }) => {
        server.middlewares.use(publishHandler(server));
        const layer = server.middlewares.stack.pop();
        if (layer) server.middlewares.stack.unshift(layer);
      },
    },
  };
}
