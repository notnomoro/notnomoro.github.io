import { useEffect, useMemo, useRef, useState } from "react";

export type DeskPost = {
  slug: string;
  href: string;
  title: string;
  summary: string;
  topic: string;
  techniques: string[];
  platform: string;
  level: string;
  minutes: number;
  date: string;
};

type Labels = {
  kicker: string;
  intro: string;
  all: string;
  read: string;
  clear: string;
  random: string;
  empty: string;
  stamp: string;
  minutes: string;
  prompt: string;
  legend: string;
  results: string;
  topics: Record<string, string>;
  banks: Record<string, string>;
  techniques: Record<string, string>;
  platforms: Record<string, string>;
  levels: Record<string, string>;
};

const TOPICS = ["bug-bounty", "pentest", "hackthebox", "privacy"] as const;
const TECHNIQUES = ["xss", "ssrf", "idor", "sqli", "recon", "auth", "privesc", "privacy"] as const;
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

export default function BlogDesk({ posts, labels }: { posts: DeskPost[]; labels: Labels }) {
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
  const [typed, setTyped] = useState(reduced ? "FERRAN.LOG  //  WRITEUPS  //  CH-01" : "");
  const [hoverTech, setHoverTech] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const ready = useRef(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setQuery(params.get("q") ?? "");
    setTopics(params.get("topic")?.split(",").filter(Boolean) ?? []);
    setTechs(params.get("tech")?.split(",").filter(Boolean) ?? []);
    setPlatforms(params.get("platform")?.split(",").filter(Boolean) ?? []);
    setLevels(params.get("level")?.split(",").filter(Boolean) ?? []);
    setRead(readStore());
    ready.current = true;
  }, []);

  useEffect(() => {
    if (!ready.current) return;
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (topics.length) params.set("topic", topics.join(","));
    if (techs.length) params.set("tech", techs.join(","));
    if (platforms.length) params.set("platform", platforms.join(","));
    if (levels.length) params.set("level", levels.join(","));
    const next = `${window.location.pathname}${params.size ? `?${params}` : ""}`;
    window.history.replaceState(null, "", next);
  }, [query, topics, techs, platforms, levels]);

  useEffect(() => {
    const tick = () => setClock(new Date().toLocaleTimeString("en-GB", { hour12: false }));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (reduced) return;
    const line = "FERRAN.LOG  //  WRITEUPS  //  CH-01";
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setTyped(line.slice(0, i));
      if (i >= line.length) window.clearInterval(id);
    }, 28);
    return () => window.clearInterval(id);
  }, [reduced]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      if (topics.length && !topics.includes(post.topic)) return false;
      if (platforms.length && !platforms.includes(post.platform)) return false;
      if (levels.length && !levels.includes(post.level)) return false;
      if (techs.length && !post.techniques.some((item) => techs.includes(item))) return false;
      if (!q) return true;
      const hay = [post.title, post.summary, ...post.techniques.map((item) => labels.techniques[item] ?? item)]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [posts, query, topics, techs, platforms, levels, labels.techniques]);

  useEffect(() => {
    setCursor((value) => Math.min(value, Math.max(visible.length - 1, 0)));
  }, [visible.length]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const typing = event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement;
      if (event.key === "/" && !typing) {
        event.preventDefault();
        inputRef.current?.focus();
      }
      if (event.key === "Escape") {
        setQuery("");
        setTopics([]);
        setTechs([]);
        setPlatforms([]);
        setLevels([]);
        inputRef.current?.blur();
      }
      if (typing) return;
      if (event.key === "j" || event.key === "ArrowDown") {
        event.preventDefault();
        setCursor((value) => Math.min(value + 1, visible.length - 1));
      }
      if (event.key === "k" || event.key === "ArrowUp") {
        event.preventDefault();
        setCursor((value) => Math.max(value - 1, 0));
      }
      if (event.key === "Enter" && visible[cursor]) {
        window.location.href = visible[cursor].href;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cursor, visible]);

  const density = posts.length ? 0.18 + (visible.length / posts.length) * 0.55 : 0.2;
  const mark = hoverTech || (visible[cursor] ? labels.techniques[visible[cursor].techniques[0]] : "43");

  function toggle(list: string[], value: string, set: (next: string[]) => void) {
    set(list.includes(value) ? list.filter((item) => item !== value) : [...list, value]);
  }

  function stamp(slug: string) {
    setRead((current) => {
      const next = current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug];
      localStorage.setItem(STORE, JSON.stringify(next));
      return next;
    });
  }

  function count(key: "topic" | "platform" | "level" | "tech", value: string) {
    return posts.filter((post) => {
      if (key === "topic") return post.topic === value;
      if (key === "platform") return post.platform === value;
      if (key === "level") return post.level === value;
      return post.techniques.includes(value);
    }).length;
  }

  const shown = String(visible.length).padStart(2, "0");
  const total = String(posts.length).padStart(2, "0");

  const clear = () => {
    setQuery("");
    setTopics([]);
    setTechs([]);
    setPlatforms([]);
    setLevels([]);
  };

  return (
    <div className="desk">
      <div className="instrument">
        <span className="instrument-stripe" aria-hidden="true" />
      <header className="desk-head">
        <SignalField density={density} label={mark || "43"} reduced={reduced} />
        <div className="desk-copy">
          <p className="desk-status">
            <span className="rec" aria-hidden="true" />
            <span>{typed}</span>
            <span className="desk-live">LIVE {clock}</span>
          </p>
          <p className="micro">{labels.kicker}</p>
          <h1>Blog</h1>
          <p className="desk-intro">{labels.intro}</p>
          <label className="console">
            <span>{labels.prompt}</span>
            <input
              ref={inputRef}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={labels.techniques.idor}
              aria-label={labels.prompt}
            />
            <i />
          </label>
          <p className="desk-count" aria-live="polite">
            {shown} / {total} {labels.results}
          </p>
        </div>
      </header>

      <div className="banks">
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
        <div className="bank bank-actions">
          <p>{labels.results}</p>
          <div>
            <button type="button" className="hit" onClick={clear}>{labels.clear}</button>
            <button
              type="button"
              className="hit hit-fill"
              onClick={() => {
                const pool = visible.length ? visible : posts;
                const pick = pool[Math.floor(Math.random() * pool.length)];
                if (pick) window.location.href = pick.href;
              }}
            >
              {labels.random}
            </button>
          </div>
        </div>
      </div>

      <p className="legend">{labels.legend}</p>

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
          {visible.map((post, index) => (
            <article
              key={post.slug}
              className={index === cursor ? "note-card is-current" : "note-card"}
              style={{ animationDelay: reduced ? "0ms" : `${index * 40}ms` }}
              onMouseEnter={() => {
                setCursor(index);
                setHoverTech(labels.techniques[post.techniques[0]] ?? "");
              }}
            >
              <span className="x c-tl" aria-hidden="true" />
              <span className="x c-tr" aria-hidden="true" />
              <span className="x c-bl" aria-hidden="true" />
              <span className="x c-br" aria-hidden="true" />
              <a href={post.href}>
                <p className="note-meta">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <span>{labels.techniques[post.techniques[0]]}</span>
                  <span>{post.date}</span>
                </p>
                <h2>{post.title}</h2>
                <p>{post.summary}</p>
                <p className="note-tags">
                  {labels.platforms[post.platform]} · {post.minutes} {labels.minutes}
                </p>
              </a>
              <div className="note-foot">
                <a className="note-go" href={post.href}>{labels.read}</a>
                <button type="button" className={read.includes(post.slug) ? "stamp on" : "stamp"} onClick={() => stamp(post.slug)}>
                  {labels.stamp}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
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

function SignalField({ density, label, reduced }: { density: number; label: string; reduced: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: -1, y: -1 });

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const glyphs = "·+x01";
    let frame = 0;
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
      const breathe = reduced ? 0 : Math.sin(frame / 48) * 0.06;
      const cols = Math.max(8, Math.floor(w / 16));
      const rows = Math.max(6, Math.floor(h / 18));
      for (let y = 0; y < rows; y += 1) {
        for (let x = 0; x < cols; x += 1) {
          const px = x * 16 + 6;
          const py = y * 18 + 14;
          const dx = mouse.current.x - px;
          const dy = mouse.current.y - py;
          const near = mouse.current.x >= 0 && dx * dx + dy * dy < 1400;
          const gate = ((x * 5 + y * 3) % 10) / 10;
          if (gate > density + breathe && !near) continue;
          const glyph = glyphs[(x * 3 + y + (reduced ? 2 : (frame >> 5))) % glyphs.length];
          ctx.fillStyle = near ? "#c41515" : "rgba(231,226,216,0.45)";
          ctx.fillText(glyph, px, py);
        }
      }
      if (mouse.current.x >= 0) {
        ctx.strokeStyle = "#c41515";
        ctx.lineWidth = 1;
        ctx.strokeRect(mouse.current.x - 14, mouse.current.y - 14, 28, 28);
        ctx.font = "12px 'IBM Plex Mono', ui-monospace, monospace";
        const text = label;
        const width = ctx.measureText(text).width;
        const pad = 8;
        let lx = mouse.current.x + 22;
        let ly = mouse.current.y - 22;
        if (lx + width + pad * 2 > w) lx = Math.max(6, mouse.current.x - width - 36);
        if (ly < 18) ly = mouse.current.y + 32;
        ctx.fillStyle = "#000";
        ctx.fillRect(lx - pad, ly - 14, width + pad * 2, 22);
        ctx.strokeRect(lx - pad, ly - 14, width + pad * 2, 22);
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
  }, [density, label, reduced]);

  return <canvas ref={ref} className="signal-field" aria-hidden="true" />;
}
