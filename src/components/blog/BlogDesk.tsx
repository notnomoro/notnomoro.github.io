import { useEffect, useMemo, useRef, useState } from "react";
import type { SiteTranslations } from "../../i18n/translations";
import AsciiSkull from "../ascii/AsciiSkull";
import { AsciiEye, AsciiLamp, AsciiLock, AsciiRadar } from "../ascii/AsciiBits";
import { load, markRead, rankOf, scream, write } from "../../lib/game";
import { commandVerb, complete, execute } from "../../lib/shell";

export type DeskPost = {
  slug: string;
  href: string;
  title: string;
  summary: string;
  topic: string;
  techniques: string[];
  platform: string;
  level: string;
  date: string;
  number: number;
  reading: string;
  seriesIndex: number;
  seriesTotal: number;
};

type Labels = SiteTranslations["blog"];

const TOPICS = ["bug-bounty", "pentest", "hackthebox", "privacy"] as const;
const TECHNIQUES = ["xss", "ssrf", "idor", "sqli", "recon", "auth", "privesc"] as const;
const PLATFORMS = ["htb", "tryhackme", "portswigger", "bounty", "lab"] as const;
const LEVELS = ["intro", "medio"] as const;
const STORE = "notnomoro-blog-read";

function readStore(): string[] {
  try {
    const raw = localStorage.getItem(STORE);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((item) => typeof item === "string") : [];
  } catch {
    return [];
  }
}

function pad(value: number) {
  return String(value).padStart(2, "0");
}

function named(map: object, key: string | undefined) {
  if (!key) return "";
  const value = (map as Record<string, string>)[key];
  return value ?? key;
}

const commandLine = commandVerb;

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function Highlight({ text, query }: { text: string; query: string }) {
  const needle = query.trim();
  if (!needle) return <>{text}</>;
  const parts = text.split(new RegExp(`(${escapeRegExp(needle)})`, "ig"));
  return (
    <>
      {parts.map((part, index) =>
        part.toLowerCase() === needle.toLowerCase() ? <mark key={index}>{part}</mark> : <span key={index}>{part}</span>,
      )}
    </>
  );
}

export default function BlogDesk({
  posts,
  labels,
  rssHref,
  updated,
  locale = "es",
}: {
  posts: DeskPost[];
  labels: Labels;
  rssHref: string;
  updated: string;
  locale?: "es" | "en";
}) {
  const reduced = useMemo(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    [],
  );
  const [query, setQuery] = useState("");
  const [topics, setTopics] = useState<string[]>([]);
  const [techs, setTechs] = useState<string[]>([]);
  const [platforms, setPlatforms] = useState<string[]>([]);
  const [levels, setLevels] = useState<string[]>([]);
  const [read, setRead] = useState<string[]>([]);
  const [cursor, setCursor] = useState(0);
  const [clock, setClock] = useState("--:--:--");
  const [typed, setTyped] = useState(reduced ? "FERRAN.LOG  //  WRITEUPS" : "");
  const [hoverTech, setHoverTech] = useState("");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [cheats, setCheats] = useState(false);
  const [output, setOutput] = useState("");
  const [fallen, setFallen] = useState(false);
  const [floppy, setFloppy] = useState("");
  const [hit, setHit] = useState<string | null>(null);
  const historyAt = useRef(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const ready = useRef(false);
  const skipScroll = useRef(true);
  const command = commandLine(query);
  const search = command ? "" : query.trim();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setQuery(params.get("q") ?? "");
    setTopics(params.get("topic")?.split(",").filter(Boolean) ?? []);
    setTechs(params.get("tech")?.split(",").filter(Boolean) ?? []);
    setPlatforms(params.get("platform")?.split(",").filter(Boolean) ?? []);
    setLevels(params.get("level")?.split(",").filter(Boolean) ?? []);
    setRead(load().read.length ? load().read : readStore());
    ready.current = true;
  }, []);

  useEffect(() => {
    if (!ready.current) return;
    const params = new URLSearchParams();
    if (search) params.set("q", search);
    if (topics.length) params.set("topic", topics.join(","));
    if (techs.length) params.set("tech", techs.join(","));
    if (platforms.length) params.set("platform", platforms.join(","));
    if (levels.length) params.set("level", levels.join(","));
    const next = `${window.location.pathname}${params.size ? `?${params}` : ""}`;
    window.history.replaceState(null, "", next);
  }, [search, topics, techs, platforms, levels]);

  useEffect(() => {
    const tick = () => setClock(new Date().toLocaleTimeString("en-GB", { hour12: false }));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (reduced) return;
    const line = "FERRAN.LOG  //  WRITEUPS";
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setTyped(line.slice(0, i));
      if (i >= line.length) window.clearInterval(id);
    }, 28);
    return () => window.clearInterval(id);
  }, [reduced]);

  const visible = useMemo(() => {
    const q = search.toLowerCase();
    return posts.filter((post) => {
      if (topics.length && !topics.includes(post.topic)) return false;
      if (platforms.length && !platforms.includes(post.platform)) return false;
      if (levels.length && !levels.includes(post.level)) return false;
      if (techs.length && !post.techniques.some((item) => techs.includes(item))) return false;
      if (!q) return true;
      const hay = [post.title, post.summary, ...post.techniques.map((item) => named(labels.techniques, item))]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [posts, search, topics, techs, platforms, levels, labels.techniques]);

  useEffect(() => {
    setCursor((value) => Math.min(value, Math.max(visible.length - 1, 0)));
  }, [visible.length]);

  useEffect(() => {
    if (skipScroll.current) {
      skipScroll.current = false;
      return;
    }
    document.querySelector(".note-card.is-current")?.scrollIntoView({
      block: "nearest",
      behavior: reduced ? "auto" : "smooth",
    });
  }, [cursor, reduced]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const typing = event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement;
      if (event.key === "?" && !typing) {
        event.preventDefault();
        setCheats((open) => !open);
        return;
      }
      if (event.key === "Escape") {
        if (cheats) {
          setCheats(false);
          return;
        }
        if (query) chomp();
        else clear();
        inputRef.current?.blur();
        return;
      }
      if (event.key === "/" && !typing) {
        event.preventDefault();
        inputRef.current?.focus();
      }
      if (typing) return;
      const inList = event.target instanceof Element && Boolean(event.target.closest(".desk-grid"));
      if (event.key === "j" || (event.key === "ArrowDown" && inList)) {
        event.preventDefault();
        setCursor((value) => Math.min(value + 1, Math.max(visible.length - 1, 0)));
      }
      if (event.key === "k" || (event.key === "ArrowUp" && inList)) {
        event.preventDefault();
        setCursor((value) => Math.max(value - 1, 0));
      }
      if (event.key === "Enter" && visible[cursor]) {
        const save = load();
        if (!save.achievements.includes("keys")) {
          save.achievements.push("keys");
          save.xp += 20;
          write(save);
        }
        window.location.href = visible[cursor].href;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cheats, cursor, query, reduced, visible]);

  const density = posts.length ? 0.18 + (visible.length / posts.length) * 0.55 : 0.2;
  const mark = hoverTech || (visible[cursor] ? named(labels.techniques, visible[cursor].techniques[0]) : "43");
  const filterCount = topics.length + techs.length + platforms.length + levels.length;
  const readCount = posts.filter((post) => read.includes(post.slug)).length;

  function toggle(list: string[], value: string, set: (next: string[]) => void) {
    set(list.includes(value) ? list.filter((item) => item !== value) : [...list, value]);
  }

  function stamp(slug: string) {
    setRead((current) => {
      const marked = current.includes(slug);
      const next = marked ? current.filter((item) => item !== slug) : [...current, slug];
      if (marked) {
        const save = load();
        save.read = next;
        write(save);
      } else {
        markRead(slug);
        setFloppy(locale === "es" ? "GUARDANDO EN DISQUETE…" : "SAVING TO DISK…");
        window.setTimeout(() => setFloppy(""), 500);
      }
      return next;
    });
    if (reduced) return;
    setHit(slug);
    window.setTimeout(() => setHit((current) => (current === slug ? null : current)), 420);
  }

  function count(key: "topic" | "platform" | "level" | "tech", value: string) {
    return posts.filter((post) => {
      if (key === "topic") return post.topic === value;
      if (key === "platform") return post.platform === value;
      if (key === "level") return post.level === value;
      return post.techniques.includes(value);
    }).length;
  }

  function clear() {
    setQuery("");
    setTopics([]);
    setTechs([]);
    setPlatforms([]);
    setLevels([]);
    setOutput("");
  }

  function chomp() {
    if (reduced) {
      clear();
      return;
    }
    scream();
    const text = query;
    let left = text.length;
    const id = window.setInterval(() => {
      left -= 1;
      setQuery(text.slice(0, Math.max(0, left)));
      if (left <= 0) {
        window.clearInterval(id);
        clear();
      }
    }, 70);
  }

  function openRandom() {
    const unread = (pool: DeskPost[]) => pool.filter((post) => !read.includes(post.slug));
    const preferred = unread(visible);
    const fallback = unread(posts);
    const pool = preferred.length ? preferred : fallback.length ? fallback : visible.length ? visible : posts;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    if (pick) window.location.href = pick.href;
  }

  function run(cmd: { verb: string; arg: string }) {
    const result = execute(`${cmd.verb} ${cmd.arg}`.trim(), posts, locale, load());
    if (result.clear) clear();
    if (result.chomp) chomp();
    if (result.random) {
      const save = load();
      save.randoms += 1;
      write(save);
      scream();
      openRandom();
    }
    if (result.crash && !reduced) {
      setFallen(true);
      document.querySelector(".desk-grid")?.classList.add("is-falling");
      window.setTimeout(() => {
        setFallen(false);
        document.querySelector(".desk-grid")?.classList.remove("is-falling");
      }, 1400);
    }
    if (result.href) window.location.href = result.href;
    if (result.output) setOutput(result.output);
  }

  const shown = pad(visible.length);
  const total = pad(posts.length);

  return (
    <div className="desk">
      <div className="instrument">
        <span className="instrument-stripe" aria-hidden="true" />
        <header className="desk-head">
          <div className="signal-stack">
            <SignalField density={density} label={mark || "43"} reduced={reduced} fallen={fallen} />
            <AsciiRadar />
          </div>
          <div className="desk-copy">
            <p className="desk-status">
              <span className="rec" aria-hidden="true" />
              <span className="desk-typed">{typed}</span>
              <AsciiEye />
              <span className="desk-live">
                LIVE {clock} · {locale === "es" ? "CASO ABIERTO HACE" : "CASE OPEN"} {Math.max(1, Math.round((Date.now() - Date.parse("2026-11-12")) / 86400000))} {locale === "es" ? "DÍAS" : "DAYS"}
              </span>
            </p>
            <p className="micro">{labels.kicker} · {rankOf(load().xp)[locale === "es" ? "es" : "en"]} [{load().xp} XP]</p>
            <h1>Blog</h1>
            <p className="desk-intro">{labels.intro}</p>
            <p className="missions">
              {locale === "es" ? "Misión del día" : "Today's mission"}: {
                (locale === "es"
                  ? ["Lee una nota de Recon", "Encuentra una palabra del glosario", "Resuelve un ROT13"]
                  : ["Read a recon note", "Find a glossary word", "Solve a ROT13"])[new Date().getDate() % 3]
              }
              {" · "}
              {locale === "es" ? "Racha" : "Streak"} {load().streak.count}
            </p>
            <AsciiSkull trigger="loop" />
            <label className="console">
              <span>{`${rankOf(load().xp).prompt}@notnomoro:${rankOf(load().xp).id === "leyenda" ? "~#" : "~$"}`}</span>
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Tab") {
                    event.preventDefault();
                    setQuery(complete(query, posts));
                    return;
                  }
                  if (event.key === "ArrowUp" || event.key === "ArrowDown") {
                    event.preventDefault();
                    const history = load().history;
                    if (!history.length) return;
                    const next = event.key === "ArrowUp"
                      ? Math.min(history.length - 1, historyAt.current + 1)
                      : Math.max(-1, historyAt.current - 1);
                    historyAt.current = next;
                    setQuery(next < 0 ? "" : history[history.length - 1 - next] ?? "");
                    return;
                  }
                  if (event.key !== "Enter") return;
                  event.preventDefault();
                  if (command) run(command);
                  else if (query.trim() && !query.includes(" ") && visible.length === 0) setOutput(execute(query, posts, locale, load()).output);
                  else if (visible[cursor]) window.location.href = visible[cursor].href;
                }}
                placeholder={labels.techniques.idor}
                aria-label={labels.prompt}
                autoCapitalize="off"
                autoCorrect="off"
                spellCheck={false}
              />
              <i />
            </label>
            {floppy && <p className="floppy">{floppy}</p>}
            {output && <pre className="console-out">{output}</pre>}
            <p className="desk-count" aria-live="polite">
              <Roll value={shown} /> / <Roll value={total} /> {labels.results}
            </p>
          </div>
        </header>

        <button
          type="button"
          className="hit filters-toggle"
          aria-expanded={filtersOpen}
          onClick={() => setFiltersOpen((open) => !open)}
        >
          {labels.filters} ({filterCount})
        </button>

        <div className={filtersOpen ? "banks is-open" : "banks"}>
          <Bank
            name={labels.banks.topic}
            items={TOPICS.map((id) => ({ id, label: labels.topics[id], count: count("topic", id) }))}
            active={topics}
            onToggle={(id) => toggle(topics, id, setTopics)}
          />
          <Bank
            name={labels.banks.technique}
            items={TECHNIQUES.map((id) => ({ id, label: labels.techniques[id], count: count("tech", id) }))}
            active={techs}
            onToggle={(id) => toggle(techs, id, setTechs)}
            onHover={setHoverTech}
          />
          <Bank
            name={labels.banks.platform}
            items={PLATFORMS.map((id) => ({ id, label: labels.platforms[id], count: count("platform", id) }))}
            active={platforms}
            onToggle={(id) => toggle(platforms, id, setPlatforms)}
          />
          <Bank
            name={labels.banks.level}
            items={LEVELS.map((id) => ({ id, label: labels.levels[id], count: count("level", id) }))}
            active={levels}
            onToggle={(id) => toggle(levels, id, setLevels)}
          />
        </div>
        <div className="bank bank-actions">
            <p>{labels.results}</p>
            <div>
              <button type="button" className="hit" onClick={clear}>{labels.clear}</button>
              <button type="button" className="hit hit-fill" onClick={openRandom}>{labels.random}</button>
              <button
                type="button"
                className="hit cheat-open"
                aria-expanded={cheats}
                onClick={() => setCheats((open) => !open)}
              >
                {labels.cheats}
              </button>
              <span className="read-tally">
                {pad(readCount)}/{pad(posts.length)} {labels.filesRead}
              </span>
            </div>
          </div>

        {cheats && (
          <div className="cheats" role="dialog" aria-label={labels.cheatTitle}>
            <p>{labels.cheatTitle}</p>
            <ul>
              {labels.cheatItems.map((item) => (
                <li key={item.keys}>
                  <kbd>{item.keys}</kbd>
                  {item.text}
                </li>
              ))}
            </ul>
          </div>
        )}

        {visible.length === 0 ? (
          <div className="note-card desk-empty">
            <span className="x c-tl" aria-hidden="true" />
            <span className="x c-tr" aria-hidden="true" />
            <span className="x c-bl" aria-hidden="true" />
            <span className="x c-br" aria-hidden="true" />
            <p>{labels.empty}</p>
            <button type="button" className="hit" onClick={clear}>{labels.clear}</button>
          </div>
        ) : (
          <div className="desk-grid">
            {visible.map((post, index) => {
              const marked = read.includes(post.slug);
              return (
                <article
                  key={post.slug}
                  data-pista={post.number === 7 ? "FERRAN{el_dato_estaba_en_la_tarjeta} trozo-7: a" : undefined}
                  className={`${index === cursor ? "note-card is-current" : "note-card"}${Date.now() - Date.parse(post.date) < 7 * 86400000 && !read.includes(post.slug) ? " is-new" : ""}`}
                  style={{ animationDelay: reduced ? "0ms" : `${index * 40}ms` }}
                  onMouseEnter={() => {
                    setCursor(index);
                    setHoverTech(named(labels.techniques, post.techniques[0]));
                  }}
                >
                  <span className="x c-tl" aria-hidden="true" />
                  <span className="x c-tr" aria-hidden="true" />
                  <span className="x c-bl" aria-hidden="true" />
                  <span className="x c-br" aria-hidden="true" />
                  <a href={post.href}>
                    {index === cursor && <span className="caret">&gt;</span>}
                    <p className="note-meta">
                      <span>#{pad(post.number)}</span>
                      <AsciiLock open={read.includes(post.slug)} />
                      <span>{named(labels.techniques, post.techniques[0])}</span>
                      <span>{post.date}</span>
                    </p>
                    {post.seriesIndex > 0 && (
                      <p className="series-chip">
                        {labels.seriesName} · {pad(post.seriesIndex)}/{pad(post.seriesTotal)}
                      </p>
                    )}
                    <h2>
                      <Highlight text={post.title} query={search} />
                    </h2>
                    <p>
                      <Highlight text={post.summary} query={search} />
                    </p>
                    <p className="note-tags">
                      {named(labels.platforms, post.platform)} · {post.reading}
                    </p>
                  </a>
                  <div className="note-foot">
                    <button
                      type="button"
                      className={marked ? `stamp on${hit === post.slug ? " just" : ""}` : "stamp"}
                      aria-pressed={marked}
                      onClick={() => stamp(post.slug)}
                    >
                      {marked ? labels.stampOn : labels.stamp}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
        <footer className="desk-end">
          <AsciiLamp />
          <p>— {labels.footerEnd} —</p>
          <p className="rot13" title="ROT13">SREENA&#123;ebg13_ab_rfpbaqr_n_ha_qrgrpgvir&#125; trozo-4: i</p>
          <p>
            <a href={rssHref}>{labels.rss}</a>
            <a href="#top">{labels.footerUp}</a>
            <span>
              {labels.footerUpdated} {updated}
            </span>
          </p>
        </footer>
        <div className="quake" aria-hidden="true">
          <pre>{output}</pre>
        </div>
      </div>
    </div>
  );
}

function Bank({
  name,
  items,
  active,
  onToggle,
  onHover,
}: {
  name: string;
  items: { id: string; label: string; count: number }[];
  active: string[];
  onToggle: (id: string) => void;
  onHover?: (label: string) => void;
}) {
  return (
    <div className="bank">
      <p>{name}</p>
      <div>
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            className={active.includes(item.id) ? "hit hit-fill" : "hit"}
            aria-pressed={active.includes(item.id)}
            onClick={() => onToggle(item.id)}
            onMouseEnter={() => onHover?.(item.label)}
            onMouseLeave={() => onHover?.("")}
          >
            {item.label}
            <em>{item.count}</em>
          </button>
        ))}
      </div>
    </div>
  );
}

function Roll({ value }: { value: string }) {
  return <span className="roll">{value}</span>;
}

function SignalField({
  density,
  label,
  reduced,
  fallen,
}: {
  density: number;
  label: string;
  reduced: boolean;
  fallen: boolean;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: -1, y: -1 });

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const glyphs = "·+x01";
    let frame = 0;
    let drop = 0;
    let raf = 0;

    const draw = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, w, h);
      ctx.font = "12px 'IBM Plex Mono', ui-monospace, monospace";
      if (fallen && !reduced) drop = Math.min(drop + 14, h + 40);
      const breathe = reduced ? 0 : Math.sin(frame / 48) * 0.06;
      const cols = Math.max(8, Math.floor(w / 16));
      const rows = Math.max(6, Math.floor(h / 18));
      for (let y = 0; y < rows; y += 1) {
        for (let x = 0; x < cols; x += 1) {
          const px = x * 16 + 6;
          const py = y * 18 + 14 + drop;
          if (py > h + 16) continue;
          const dx = mouse.current.x - px;
          const dy = mouse.current.y - (y * 18 + 14);
          const near = mouse.current.x >= 0 && dx * dx + dy * dy < 1400;
          const gate = ((x * 5 + y * 3) % 10) / 10;
          if (gate > density + breathe && !near) continue;
          const glyph = glyphs[(x * 3 + y + (reduced ? 2 : frame >> 5)) % glyphs.length];
          ctx.fillStyle = near ? "#c41515" : "rgba(231,226,216,0.45)";
          ctx.fillText(glyph, px, py);
        }
      }
      if (mouse.current.x >= 0 && !fallen) {
        ctx.strokeStyle = "#c41515";
        ctx.lineWidth = 1;
        ctx.strokeRect(mouse.current.x - 14, mouse.current.y - 14, 28, 28);
        ctx.font = "12px 'IBM Plex Mono', ui-monospace, monospace";
        const text = label;
        const width = ctx.measureText(text).width;
        const padX = 8;
        let lx = mouse.current.x + 22;
        let ly = mouse.current.y - 22;
        if (lx + width + padX * 2 > w) lx = Math.max(6, mouse.current.x - width - 36);
        if (ly < 18) ly = mouse.current.y + 32;
        ctx.fillStyle = "#000";
        ctx.fillRect(lx - padX, ly - 14, width + padX * 2, 22);
        ctx.strokeRect(lx - padX, ly - 14, width + padX * 2, 22);
        ctx.fillStyle = "#e7e2d8";
        ctx.fillText(text, lx, ly);
      }
      if (!reduced) {
        frame += 1;
        raf = requestAnimationFrame(draw);
      }
    };

    draw();
    const move = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      mouse.current = { x: event.clientX - box.left, y: event.clientY - box.top };
      if (reduced) draw();
    };
    const leave = () => {
      mouse.current = { x: -1, y: -1 };
      if (reduced) draw();
    };
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", leave);
    };
  }, [density, fallen, label, reduced]);

  return <canvas ref={ref} className={fallen ? "signal-field is-fallen" : "signal-field"} aria-hidden="true" />;
}
