export type Inline =
  | { t: "text"; v: string }
  | { t: "code"; v: string }
  | { t: "em"; c: Inline[] }
  | { t: "strong"; c: Inline[] }
  | { t: "link"; href: string; c: Inline[] }
  | { t: "img"; alt: string; src: string };

export type Block =
  | { t: "h"; n: 1 | 2 | 3; c: Inline[] }
  | { t: "p"; c: Inline[] }
  | { t: "ul"; items: Inline[][] }
  | { t: "ol"; items: Inline[][] }
  | { t: "quote"; c: Inline[] }
  | { t: "code"; lang: string; v: string }
  | { t: "hr" };

export type Doc = {
  title?: string;
  summary?: string;
  blocks: Block[];
};

function unquote(value: string) {
  const trimmed = value.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"') && trimmed.length >= 2) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'") && trimmed.length >= 2)
  ) {
    return trimmed.slice(1, -1);
  }
  return trimmed;
}

function safeHref(href: string) {
  if (!href || /[\s<>"']/.test(href)) return "";
  if (/^(https?:\/\/|mailto:)/i.test(href)) return href;
  if ((href.startsWith("/") && !href.startsWith("//")) || href.startsWith("#") || href.startsWith("./") || href.startsWith("../")) {
    return href;
  }
  return "";
}

function safeImage(href: string) {
  if (!href || /[\s<>"']/.test(href)) return "";
  if (/^https:\/\//i.test(href)) return href;
  if (href.startsWith("/") && !href.startsWith("//")) return href;
  return "";
}

function specialAt(src: string, index: number) {
  const ch = src[index];
  if (ch === "`" || ch === "*" || ch === "_" || ch === "[") return true;
  return ch === "!" && src[index + 1] === "[";
}

function readWrapped(src: string, index: number) {
  if (src[index] !== "[") return null;
  const close = src.indexOf("]", index + 1);
  if (close < 0 || src[close + 1] !== "(") return null;
  const end = src.indexOf(")", close + 2);
  if (end < 0) return null;
  return { label: src.slice(index + 1, close), href: src.slice(close + 2, end).trim(), next: end + 1 };
}

function textOf(nodes: Inline[]): string {
  return nodes
    .map((node) => {
      if (node.t === "text" || node.t === "code") return node.v;
      if (node.t === "img") return node.alt;
      return textOf(node.c);
    })
    .join("");
}

function inlines(src: string): Inline[] {
  const out: Inline[] = [];
  let i = 0;
  while (i < src.length) {
    if (src.startsWith("![", i)) {
      const image = readWrapped(src, i + 1);
      const srcUrl = image ? safeImage(image.href) : "";
      if (image && srcUrl) {
        out.push({ t: "img", alt: textOf(inlines(image.label)), src: srcUrl });
        i = image.next;
        continue;
      }
    }
    if (src[i] === "`") {
      const end = src.indexOf("`", i + 1);
      if (end > i) {
        out.push({ t: "code", v: src.slice(i + 1, end) });
        i = end + 1;
        continue;
      }
    }
    if (src.startsWith("**", i) || src.startsWith("__", i)) {
      const mark = src.slice(i, i + 2);
      const end = src.indexOf(mark, i + 2);
      if (end > i + 1) {
        out.push({ t: "strong", c: inlines(src.slice(i + 2, end)) });
        i = end + 2;
        continue;
      }
    }
    if ((src[i] === "*" || src[i] === "_") && src[i + 1] !== " ") {
      const end = src.indexOf(src[i], i + 1);
      if (end > i + 1) {
        out.push({ t: "em", c: inlines(src.slice(i + 1, end)) });
        i = end + 1;
        continue;
      }
    }
    if (src[i] === "[") {
      const link = readWrapped(src, i);
      const href = link ? safeHref(link.href) : "";
      if (link && href) {
        out.push({ t: "link", href, c: inlines(link.label) });
        i = link.next;
        continue;
      }
    }
    let j = i + 1;
    while (j < src.length && !specialAt(src, j)) j += 1;
    out.push({ t: "text", v: src.slice(i, j) });
    i = j;
  }
  return out;
}

function isBlock(line: string) {
  return (
    line.startsWith("```") ||
    /^(-{3,}|\*{3,}|_{3,})\s*$/.test(line) ||
    /^#{1,3}\s+/.test(line) ||
    /^>\s?/.test(line) ||
    /^\s*[-*+]\s+/.test(line) ||
    /^\s*\d+[.)]\s+/.test(line)
  );
}

function blocks(src: string): Block[] {
  const lines = src.split("\n");
  const out: Block[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i] ?? "";
    if (!line.trim()) {
      i += 1;
      continue;
    }
    if (line.startsWith("```")) {
      const lang = line.slice(3).trim().slice(0, 24);
      const buf: string[] = [];
      i += 1;
      while (i < lines.length && !(lines[i] ?? "").startsWith("```")) {
        buf.push(lines[i] ?? "");
        i += 1;
      }
      if (i < lines.length) i += 1;
      out.push({ t: "code", lang, v: buf.join("\n") });
      continue;
    }
    if (/^(-{3,}|\*{3,}|_{3,})\s*$/.test(line)) {
      out.push({ t: "hr" });
      i += 1;
      continue;
    }
    const heading = /^(#{1,3})\s+(.*)$/.exec(line);
    if (heading) {
      const level = heading[1].length;
      const n: 1 | 2 | 3 = level === 1 ? 1 : level === 2 ? 2 : 3;
      out.push({ t: "h", n, c: inlines(heading[2].trim()) });
      i += 1;
      continue;
    }
    if (/^>\s?/.test(line)) {
      const buf: string[] = [];
      while (i < lines.length && /^>\s?/.test(lines[i] ?? "")) {
        buf.push((lines[i] ?? "").replace(/^>\s?/, ""));
        i += 1;
      }
      out.push({ t: "quote", c: inlines(buf.join(" ")) });
      continue;
    }
    if (/^\s*[-*+]\s+/.test(line)) {
      const items: Inline[][] = [];
      while (i < lines.length && /^\s*[-*+]\s+/.test(lines[i] ?? "")) {
        items.push(inlines((lines[i] ?? "").replace(/^\s*[-*+]\s+/, "")));
        i += 1;
      }
      out.push({ t: "ul", items });
      continue;
    }
    if (/^\s*\d+[.)]\s+/.test(line)) {
      const items: Inline[][] = [];
      while (i < lines.length && /^\s*\d+[.)]\s+/.test(lines[i] ?? "")) {
        items.push(inlines((lines[i] ?? "").replace(/^\s*\d+[.)]\s+/, "")));
        i += 1;
      }
      out.push({ t: "ol", items });
      continue;
    }
    const buf: string[] = [];
    while (i < lines.length && (lines[i] ?? "").trim() && !isBlock(lines[i] ?? "")) {
      buf.push((lines[i] ?? "").trim());
      i += 1;
    }
    if (buf.length) out.push({ t: "p", c: inlines(buf.join(" ")) });
    else i += 1;
  }
  return out;
}

export function parseMd(source: string): Doc {
  let body = source.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
  const meta: { title?: string; summary?: string } = {};
  if (body.startsWith("---\n")) {
    const end = body.indexOf("\n---", 3);
    if (end > 0) {
      const front = body.slice(4, end);
      body = body.slice(end + 4).replace(/^\n/, "");
      for (const line of front.split("\n")) {
        const match = /^([A-Za-z0-9_-]+):\s*(.*)$/.exec(line);
        if (!match) continue;
        const key = match[1];
        const value = unquote(match[2] ?? "");
        if ((key === "title" || key === "summary") && value) meta[key] = value;
      }
    }
  }
  return { title: meta.title, summary: meta.summary, blocks: blocks(body) };
}
