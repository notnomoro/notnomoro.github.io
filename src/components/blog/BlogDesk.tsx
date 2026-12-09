import { useEffect, useMemo, useRef, useState } from "react";
import { say, type Locale } from "../../i18n/locales";
import type { SiteTranslations } from "../../i18n/translations";
import { load, markRead, scream, write } from "../../lib/game";
import { countFor, matches, norm, type FilterState } from "../../lib/filterPosts";
import { commandVerb, complete, execute } from "../../lib/shell";
import PublishPost from "./PublishPost";

export type DeskPost = {
  slug: string;
  href: string;
  title: string;
  summary: string;
  excerpt: string;
  topic: string;
  techniques: string[];
  platform: string;
  level: string;
  date: string;
  number: number;
  reading: string;
  seconds: number;
  words: number;
  series: "en-una-frase" | "criterio";
  seriesIndex: number;
  seriesTotal: number;
};

type Labels = SiteTranslations["blog"];
type SortKey = "recientes" | "antiguas" | "cortas" | "intro";

const TOPICS = ["bug-bounty", "pentest", "hackthebox", "privacy"] as const;
const TECHNIQUES = ["xss", "ssrf", "idor", "sqli", "recon", "auth", "privesc", "privacy"] as const;
const PLATFORMS = ["htb", "tryhackme", "portswigger", "bounty", "lab"] as const;
const LEVELS = ["intro", "medio"] as const;
const START = ["alcance", "recon", "auth", "forma-de-un-reporte"] as const;
const STORE = "notnomoro-blog-read";

const SKULL = `        .____SI____,
     _d$$$$$$$$$$$$$SL_
  .d$$$$$$$$$$$$$$$$$SSSL,
 .$$$$$$$$$$$$$$$$$$$$Ii,
.$$$$$$$$$$$$$$$$$$$$$$Si:
 d$$$$$$$$$$$$$$$$$$$$$$Sj
'SSSS$$$$$$$$$$$$SSSSSSII:
 ':iiiS$$S\"\"\"\"S$$$$SSI\"\"7:
  iiI$j    *   l$$?    *  i:
  7S$$$$__,.__S$$$$S__ ._d:
    '$$SIIISS$S?  7SIIi:::
      :I $$ $$ SS SS SS ::`;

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

function listParam(params: URLSearchParams, key: string, legacy?: string) {
  return (params.get(key) ?? (legacy ? params.get(legacy) : null) ?? "").split(",").filter(Boolean);
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function relevance(post: DeskPost, q: string) {
  const words = q.split(/\s+/).filter(Boolean);
  return words.reduce((sum, word) => {
    const title = norm(post.title);
    let next = sum;
    if (title.startsWith(word) || title.split(/\s+/).includes(word)) next += 8;
    else if (title.includes(word)) next += 4;
    if (norm(post.slug).includes(word)) next += 3;
    if (post.techniques.some((tech) => tech.includes(word))) next += 3;
    if (norm(post.summary).includes(word) || norm(post.excerpt).includes(word)) next += 1;
    return next;
  }, 0);
}

function splitTitle(title: string) {
  const suffixes = [", en una frase", ", in one sentence"];
  const suffix = suffixes.find((item) => title.toLowerCase().endsWith(item));
  if (!suffix) return { head: title, tail: "" };
  return { head: title.slice(0, title.length - suffix.length), tail: title.slice(title.length - suffix.length) };
}

function Highlight({ text, query }: { text: string; query: string }) {
  const words = norm(query).split(/\s+/).filter(Boolean);
  if (!words.length) return <>{text}</>;
  const parts = text.split(new RegExp(`(${words.map(escapeRegExp).join("|")})`, "ig"));
  return (
    <>
      {parts.map((part, index) =>
        words.includes(norm(part)) ? <mark key={index}>{part}</mark> : <span key={index}>{part}</span>,
      )}
    </>
  );
}

export default function BlogDesk({
  posts,
  labels,
  rssHref,
  glossaryHref,
  updated,
  locale = "es",
}: {
  posts: DeskPost[];
  labels: Labels;
  rssHref: string;
  glossaryHref: string;
  updated: string;
  locale?: Locale;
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
  const [series, setSeries] = useState("");
  const [sort, setSort] = useState<SortKey>("recientes");
  const [hideRead, setHideRead] = useState(false);
  const [read, setRead] = useState<string[]>([]);
  const [cursor, setCursor] = useState(0);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [cheats, setCheats] = useState(false);
  const [output, setOutput] = useState("");
  const [fallen, setFallen] = useState(false);
  const [hit, setHit] = useState<string | null>(null);
  const historyAt = useRef(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const [hydrated, setHydrated] = useState(false);
  const [searchFocus, setSearchFocus] = useState(false);
  const skipScroll = useRef(true);
  const command = commandVerb(query);
  const isCommand = Boolean(command);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setQuery(params.get("q") ?? "");
    setTopics(listParam(params, "tema", "topic"));
    setTechs(listParam(params, "tec", "tech"));
    setPlatforms(listParam(params, "donde", "platform"));
    setLevels(listParam(params, "nivel", "level"));
    setSeries(params.get("serie") ?? "");
    const orden = params.get("orden");
    if (orden === "antiguas" || orden === "cortas" || orden === "intro" || orden === "recientes") setSort(orden);
    setHideRead(params.get("ocultar") === "1");
    setRead(load().read.length ? load().read : readStore());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const params = new URLSearchParams();
    if (query.trim() && !isCommand) params.set("q", query.trim());
    if (topics.length) params.set("tema", topics.join(","));
    if (levels.length) params.set("nivel", levels.join(","));
    if (platforms.length) params.set("donde", platforms.join(","));
    if (techs.length) params.set("tec", techs.join(","));
    if (series) params.set("serie", series);
    if (sort !== "recientes") params.set("orden", sort);
    if (hideRead) params.set("ocultar", "1");
    const next = `${window.location.pathname}${params.size ? `?${params}` : ""}`;
    window.history.replaceState(null, "", next);
  }, [hydrated, query, topics, techs, platforms, levels, series, sort, hideRead, isCommand]);

  const indexed = useMemo(
    () =>
      posts.map((post) => ({
        ...post,
        hay: norm(
          [
            post.title,
            post.summary,
            post.excerpt,
            named(labels.topics, post.topic),
            ...post.techniques.map((item) => named(labels.techniques, item)),
            named(labels.platforms, post.platform),
            named(labels.levels, post.level),
          ].join(" "),
        ),
      })),
    [posts, labels],
  );

  const state: FilterState = useMemo(
    () => ({
      q: isCommand ? "" : query,
      topic: topics,
      level: levels,
      plat: platforms,
      tech: techs,
      hideRead,
      read,
    }),
    [isCommand, query, topics, levels, platforms, techs, hideRead, read],
  );

  const visible = useMemo(() => {
    let list = indexed.filter((post) => matches(post, state));
    if (series === "en-una-frase" || series === "criterio") {
      list = list.filter((post) => post.series === series);
    }
    const byDate = (a: DeskPost, b: DeskPost) => (a.date < b.date ? 1 : a.date > b.date ? -1 : b.number - a.number);
    if (sort === "antiguas") list = [...list].sort((a, b) => byDate(b, a));
    else if (sort === "cortas") list = [...list].sort((a, b) => a.seconds - b.seconds || byDate(a, b));
    else if (sort === "intro") {
      list = [...list].sort((a, b) => {
        const level = Number(a.level !== "intro") - Number(b.level !== "intro");
        return level || byDate(a, b);
      });
    } else list = [...list].sort(byDate);
    const q = norm(state.q.trim());
    if (q && sort === "recientes") {
      list = [...list].sort((a, b) => relevance(b, q) - relevance(a, q) || byDate(a, b));
    }
    return list;
  }, [indexed, state, series, sort]);

  useEffect(() => {
    setCursor(0);
  }, [query]);

  useEffect(() => {
    setCursor((value) => Math.min(value, Math.max(visible.length - 1, 0)));
  }, [visible.length]);

  useEffect(() => {
    if (skipScroll.current) {
      skipScroll.current = false;
      return;
    }
    document.querySelector(".note-row.is-current")?.scrollIntoView({
      block: "nearest",
      behavior: reduced ? "auto" : "smooth",
    });
  }, [cursor, reduced]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const typing = event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement || event.target instanceof HTMLSelectElement;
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
        return;
      }
      if (typing) return;
      if (event.key === "j") {
        event.preventDefault();
        setCursor((value) => Math.min(value + 1, Math.max(visible.length - 1, 0)));
      }
      if (event.key === "k") {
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

  const filterCount = topics.length + techs.length + platforms.length + levels.length + (hideRead ? 1 : 0) + (series ? 1 : 0);
  const readCount = posts.filter((post) => read.includes(post.slug)).length;
  const fresh = hydrated && readCount === 0;
  const topicCount = new Set(posts.map((post) => post.topic)).size;
  const techCount = new Set(posts.flatMap((post) => post.techniques)).size;
  const phraseCount = posts.filter((post) => post.series === "en-una-frase").length;
  const criterionCount = posts.filter((post) => post.series === "criterio").length;
  const techItems = [...TECHNIQUES].sort((a, b) =>
    named(labels.techniques, a).localeCompare(named(labels.techniques, b), locale),
  );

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
      }
      return next;
    });
    if (reduced) return;
    setHit(slug);
    window.setTimeout(() => setHit((current) => (current === slug ? null : current)), 420);
  }

  function clear() {
    setQuery("");
    setTopics([]);
    setTechs([]);
    setPlatforms([]);
    setLevels([]);
    setSeries("");
    setSort("recientes");
    setHideRead(false);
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
    const save = load();
    save.randoms += 1;
    write(save);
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
      scream();
      openRandom();
    }
    if (result.crash && !reduced) {
      setFallen(true);
      document.querySelector(".note-list")?.classList.add("is-falling");
      window.setTimeout(() => {
        setFallen(false);
        document.querySelector(".note-list")?.classList.remove("is-falling");
      }, 1400);
    }
    if (result.href) window.location.href = result.href;
    if (result.output) setOutput(result.output);
  }

  function pickSeries(next: "en-una-frase" | "criterio") {
    setSeries((current) => (current === next ? "" : next));
  }

  const activeChips = [
    ...topics.map((id) => ({ key: `tema:${id}`, label: named(labels.topics, id), drop: () => toggle(topics, id, setTopics) })),
    ...levels.map((id) => ({ key: `nivel:${id}`, label: named(labels.levels, id), drop: () => toggle(levels, id, setLevels) })),
    ...platforms.map((id) => ({ key: `donde:${id}`, label: named(labels.platforms, id), drop: () => toggle(platforms, id, setPlatforms) })),
    ...techs.map((id) => ({ key: `tec:${id}`, label: named(labels.techniques, id), drop: () => toggle(techs, id, setTechs) })),
    ...(series
      ? [{
          key: "serie",
          label: series === "criterio" ? labels.seriesCriterion : labels.seriesPhrase,
          drop: () => setSeries(""),
        }]
      : []),
    ...(query.trim() && !isCommand ? [{ key: "q", label: `"${query.trim()}"`, drop: () => setQuery("") }] : []),
  ];

  const startPosts = START.map((slug) => posts.find((post) => post.slug === slug)).filter((post): post is DeskPost => Boolean(post));
  const suggestOpen = searchFocus && !isCommand && query.trim().length > 0 && visible.length > 0;
  const suggestFrom = Math.max(0, Math.min(Math.max(cursor - 2, 0), Math.max(visible.length - 6, 0)));
  const suggestions = visible.slice(suggestFrom, suggestFrom + 6);
  const matchRatio = posts.length ? visible.length / posts.length : 0;

  function openCurrent() {
    if (command) run(command);
    else if (visible[cursor]) window.location.href = visible[cursor].href;
  }

  return (
    <div className="desk">
      <div className={fallen ? "instrument is-fallen" : "instrument"}>
        <span className="instrument-stripe" aria-hidden="true" />
        <header className="desk-head">
          <div className="desk-copy">
            <p className="micro">{labels.kicker}</p>
            <h1>Blog</h1>
            <p className="desk-intro">{labels.intro}</p>
            <p className="desk-stats">
              {posts.length} {labels.results} · {topicCount} {labels.topicsWord} · {techCount} {labels.techsWord} · {labels.lastWord} {updated}
            </p>
          </div>
          <pre className="desk-skull" aria-hidden="true">{SKULL}</pre>
        </header>

        {import.meta.env.DEV && <PublishPost locale={locale} />}

        <form
          className="search-bar"
          role="search"
          onSubmit={(event) => {
            event.preventDefault();
            openCurrent();
          }}
        >
          <div className={searchFocus ? "console is-hot" : "console"}>
            <div className="console-top">
              <span className="console-prompt">{labels.prompt}</span>
              {isCommand && <em className="console-mode">{say(locale ?? "es", "comando", "command", "команда")}</em>}
              <span className="match-meter" aria-hidden="true">
                <i style={{ transform: `scaleX(${matchRatio})` }} />
              </span>
              <p className="desk-count" aria-live="polite">
                {visible.length} / {posts.length}
              </p>
            </div>
            <div className="console-line">
              <span className="console-gt" aria-hidden="true">&gt;</span>
              <input
                ref={inputRef}
                value={query}
                role="combobox"
                aria-expanded={suggestOpen}
                aria-controls="search-suggest"
                aria-autocomplete="list"
                aria-activedescendant={suggestOpen && visible[cursor] ? `suggest-${visible[cursor].slug}` : undefined}
                onChange={(event) => setQuery(event.target.value)}
                onFocus={() => setSearchFocus(true)}
                onBlur={() => setSearchFocus(false)}
                onKeyDown={(event) => {
                  if (event.key === "Tab") {
                    event.preventDefault();
                    setQuery(complete(query, posts));
                    return;
                  }
                  if (event.key === "Escape" && query && !command) {
                    event.preventDefault();
                    event.stopPropagation();
                    setQuery("");
                    return;
                  }
                  if (event.key === "ArrowUp" || event.key === "ArrowDown") {
                    event.preventDefault();
                    if (query.trim() && !command && visible.length) {
                      setCursor((value) => (
                        event.key === "ArrowDown"
                          ? Math.min(value + 1, visible.length - 1)
                          : Math.max(value - 1, 0)
                      ));
                      return;
                    }
                    const history = load().history;
                    if (!history.length) return;
                    const next = event.key === "ArrowUp"
                      ? Math.min(history.length - 1, historyAt.current + 1)
                      : Math.max(-1, historyAt.current - 1);
                    historyAt.current = next;
                    setQuery(next < 0 ? "" : history[history.length - 1 - next] ?? "");
                  }
                }}
                placeholder={labels.searchPlaceholder}
                aria-label={labels.prompt}
                enterKeyHint="search"
                autoCapitalize="off"
                autoCorrect="off"
                spellCheck={false}
              />
              {query && (
                <button
                  type="button"
                  className="console-clear"
                  aria-label={labels.clear}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => {
                    setQuery("");
                    inputRef.current?.focus();
                  }}
                >
                  ×
                </button>
              )}
            </div>
            {isCommand && <p className="console-hint">tab · enter</p>}
            {suggestOpen && (
              <ul id="search-suggest" className="suggest" role="listbox">
                {suggestions.map((post, index) => {
                  const at = suggestFrom + index;
                  const title = splitTitle(post.title);
                  return (
                    <li key={post.slug} role="presentation">
                      <button
                        type="button"
                        id={`suggest-${post.slug}`}
                        role="option"
                        aria-selected={at === cursor}
                        className={at === cursor ? "suggest-row is-current" : "suggest-row"}
                        onMouseEnter={() => setCursor(at)}
                        onMouseDown={(event) => {
                          event.preventDefault();
                          window.location.href = post.href;
                        }}
                      >
                        <span className="note-num">#{pad(post.number)}</span>
                        <span className="suggest-title">
                          <Highlight text={title.head} query={state.q} />
                          {title.tail && <span className="note-tail">{title.tail}</span>}
                        </span>
                        <span className="suggest-meta">
                          {post.techniques.slice(0, 2).map((item) => named(labels.techniques, item)).join(" · ")}
                          {post.techniques.length > 0 ? " · " : ""}
                          {post.reading}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </form>
        {output && <pre className="console-out">{output}</pre>}
        <p className="shortcut-legend">{labels.shortcuts}</p>

        <button
          type="button"
          className="hit filters-toggle"
          aria-expanded={filtersOpen}
          onClick={() => setFiltersOpen((open) => !open)}
        >
          {labels.filters} ({filterCount})
        </button>

        <div className={filtersOpen ? "banks is-open" : "banks"}>
          <div className="filter-line">
            <Chips
              name={labels.banks.topic}
              items={TOPICS.map((id) => ({ id, label: named(labels.topics, id), count: countFor(indexed, state, "topic", id) }))}
              active={topics}
              onToggle={(id) => toggle(topics, id, setTopics)}
            />
            <Chips
              name={labels.banks.level}
              items={LEVELS.map((id) => ({ id, label: named(labels.levels, id), count: countFor(indexed, state, "level", id) }))}
              active={levels}
              onToggle={(id) => toggle(levels, id, setLevels)}
            />
            <label className="sort-label">
              {labels.sort}
              <select className="sort-select" value={sort} onChange={(event) => setSort(event.target.value as SortKey)} aria-label={labels.sort}>
                <option value="recientes">{labels.sortRecent}</option>
                <option value="antiguas">{labels.sortOld}</option>
                <option value="cortas">{labels.sortShort}</option>
                <option value="intro">{labels.sortIntro}</option>
              </select>
            </label>
            <button type="button" className={hideRead ? "hit hit-fill" : "hit"} aria-pressed={hideRead} onClick={() => setHideRead((value) => !value)}>
              {labels.hideRead}
            </button>
            <button type="button" className="hit" onClick={clear}>{labels.clear}</button>
          </div>
          <div className="filter-line filter-where">
            <Chips
              name={labels.where}
              items={PLATFORMS.map((id) => ({ id, label: named(labels.platforms, id), count: countFor(indexed, state, "plat", id) }))}
              active={platforms}
              onToggle={(id) => toggle(platforms, id, setPlatforms)}
            />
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

        <div className={fresh ? "desk-body is-fresh" : "desk-body"}>
          <div className="desk-main">
            {activeChips.length > 0 && (
              <p className="active-filters">
                <span>{labels.filtering}:</span>
                {activeChips.map((chip) => (
                  <button key={chip.key} type="button" className="hit" onClick={chip.drop}>
                    {chip.label} ✕
                  </button>
                ))}
              </p>
            )}
            {readCount === posts.length && posts.length > 0 && (
              <p className="case-closed">
                {readCount} / {posts.length} · {labels.closed}
                {" "}
                <a href={glossaryHref}>{labels.glossary}</a>
                {" "}
                <a href={rssHref}>{labels.rss}</a>
              </p>
            )}
            {visible.length === 0 ? (
              <div className="desk-empty">
                <p>{labels.empty}</p>
                <div>
                  {labels.suggestions.map((word) => (
                    <button key={word} type="button" className="hit" onClick={() => setQuery(word)}>
                      {word}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <ol className="note-list">
                {visible.map((post, index) => {
                  const marked = read.includes(post.slug);
                  const title = splitTitle(post.title);
                  return (
                    <li
                      key={post.slug}
                      data-pista={post.number === 7 ? "FERRAN{el_dato_estaba_en_la_tarjeta} trozo-7: a" : undefined}
                      className={index === cursor ? "note-row is-current" : "note-row"}
                      onMouseEnter={() => setCursor(index)}
                    >
                      <a className="note-link" href={post.href}>
                        <span className="note-top">
                          <span className="note-num">#{pad(post.number)}</span>
                          <span className="note-title">
                            <Highlight text={title.head} query={state.q} />
                            {title.tail && <span className="note-tail">{title.tail}</span>}
                          </span>
                          <time dateTime={post.date}>{post.date}</time>
                        </span>
                        <span className="note-mid">
                          <span className="note-summary">
                            <Highlight text={post.summary} query={state.q} />
                          </span>
                          <span className="note-reading">{post.reading}</span>
                        </span>
                        <span className="note-tags">
                          {post.techniques.map((item) => (
                            <span key={item} className="tag tag-tech">{named(labels.techniques, item)}</span>
                          ))}
                          <span className="tag">{named(labels.topics, post.topic)}</span>
                          <span className="tag">{named(labels.platforms, post.platform)}</span>
                          <span className={post.level === "medio" ? "tag tag-mid" : "tag"}>{named(labels.levels, post.level)}</span>
                          <span className="tag">{post.series === "criterio" ? labels.seriesCriterion : labels.seriesPhrase}</span>
                        </span>
                      </a>
                      <button
                        type="button"
                        className={marked ? `stamp on${hit === post.slug ? " just" : ""}` : "stamp"}
                        aria-pressed={marked}
                        onClick={() => stamp(post.slug)}
                      >
                        {marked ? labels.stampOn : labels.stamp}
                      </button>
                    </li>
                  );
                })}
              </ol>
            )}
          </div>

          <aside className="desk-side">
            <section className="progress-card">
              <p>{labels.progress}</p>
              <p className="progress-count">{readCount} / {posts.length}</p>
              <div className="progress-track" role="progressbar" aria-valuemin={0} aria-valuemax={posts.length} aria-valuenow={readCount}>
                <span style={{ width: posts.length ? `${(readCount / posts.length) * 100}%` : "0%" }} />
              </div>
              <button type="button" className="hit hit-fill" onClick={openRandom}>{labels.randomUnread}</button>
            </section>
            <section className="start-here">
              <p>{labels.startHere}</p>
              <p className="side-blurb">{labels.startWhy}</p>
              <ol>
                {startPosts.map((post) => (
                  <li key={post.slug}>
                    <a href={post.href}>{post.title}</a>
                  </li>
                ))}
              </ol>
            </section>
            <section className="tech-az">
              <p>{labels.techniquesAz}</p>
              <div>
                {techItems.map((id) => (
                  <button
                    key={id}
                    type="button"
                    className={techs.includes(id) ? "hit hit-fill" : "hit"}
                    aria-pressed={techs.includes(id)}
                    onClick={() => toggle(techs, id, setTechs)}
                  >
                    {named(labels.techniques, id)}
                    <em>{countFor(indexed, state, "tech", id)}</em>
                  </button>
                ))}
              </div>
            </section>
            <section className="series-block">
              <p>{labels.seriesHeading}</p>
              <button type="button" className={series === "en-una-frase" ? "series-link on" : "series-link"} aria-pressed={series === "en-una-frase"} onClick={() => pickSeries("en-una-frase")}>
                <strong>{labels.seriesPhrase} · {phraseCount}</strong>
                <span>{labels.seriesPhraseBlurb}</span>
              </button>
              <button type="button" className={series === "criterio" ? "series-link on" : "series-link"} aria-pressed={series === "criterio"} onClick={() => pickSeries("criterio")}>
                <strong>{labels.seriesCriterion} · {criterionCount}</strong>
                <span>{labels.seriesCriterionBlurb}</span>
              </button>
            </section>
          </aside>
        </div>

        <footer className="desk-end">
          <p>— {labels.footerEnd} —</p>
          <p className="rot13" title="ROT13">SREENA&#123;ebg13_ab_rfpbaqr_n_ha_qrgrpgvir&#125; trozo-4: i</p>
          <p>
            <a href={rssHref}>{labels.rss}</a>
            <a href={glossaryHref}>{labels.glossary}</a>
            <a href="#top">{labels.footerUp}</a>
          </p>
        </footer>
        <div className="quake" aria-hidden="true">
          <pre>{output}</pre>
        </div>
      </div>
    </div>
  );
}

function Chips({
  name,
  items,
  active,
  onToggle,
}: {
  name: string;
  items: { id: string; label: string; count: number }[];
  active: string[];
  onToggle: (id: string) => void;
}) {
  return (
    <div className="chip-row">
      <p>{name}</p>
      <div>
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            className={active.includes(item.id) ? "hit hit-fill" : "hit"}
            aria-pressed={active.includes(item.id)}
            onClick={() => onToggle(item.id)}
          >
            {item.label}
            <em>{item.count}</em>
          </button>
        ))}
      </div>
    </div>
  );
}
