import { useEffect, useMemo, useRef, useState } from "react";
import { addXp, load, markRead, noteOpen, unlock, write } from "../../lib/game";
import { parseMd, type Doc } from "../../lib/md";
import MarkdownView from "./MarkdownView";
import PixelMoth from "./PixelMoth";

const FLOAT_KEY = "notnomoro-read-float";
const MAX_FILE = 200_000;

function estimateSeconds(estimate: string) {
  const amount = Number(estimate.replace(/[^\d]/g, "")) || 0;
  return estimate.includes("min") ? amount * 60 : amount;
}

function clock(seconds: number) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const rest = seconds % 60;
  const mm = String(minutes).padStart(2, "0");
  const ss = String(rest).padStart(2, "0");
  if (hours > 0) return `${hours}:${mm}:${ss}`;
  return `${mm}:${ss}`;
}

function isNoteFile(file: File) {
  return /\.(md|markdown|txt)$/i.test(file.name) || file.type.startsWith("text/");
}

export default function PostPlay({
  slug,
  title,
  locale,
  estimate,
}: {
  slug: string;
  title: string;
  locale: "es" | "en";
  estimate: string;
}) {
  const [typed, setTyped] = useState("");
  const [kid, setKid] = useState(false);
  const [note, setNote] = useState("");
  const [elapsed, setElapsed] = useState(0);
  const [closed, setClosed] = useState(false);
  const [view, setView] = useState<"src" | "read">("src");
  const [bundle, setBundle] = useState<{ name: string; doc: Doc }[] | null>(null);
  const [names, setNames] = useState<string[]>([]);
  const [mdError, setMdError] = useState("");
  const [drag, setDrag] = useState(false);
  const [shut, setShut] = useState(false);
  const [reduced, setReduced] = useState(false);
  const es = locale === "es";
  const doc = useMemo(() => parseMd(note), [note]);
  const goal = estimateSeconds(estimate);
  const filled = goal > 0 ? Math.min(8, Math.round((elapsed / goal) * 8)) : 0;

  useEffect(() => {
    noteOpen(slug);
    const save = load();
    const stored = save.notes[slug] ?? "";
    setNote(stored);
    setView(stored.trim() ? "read" : "src");
    setBundle(null);
    setNames([]);
    setMdError("");
    setShut(sessionStorage.getItem(FLOAT_KEY) === "1");
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(motion.matches);
    let typer = 0;
    if (motion.matches) {
      setTyped(title);
    } else {
      let i = 0;
      typer = window.setInterval(() => {
        i += 1;
        setTyped(title.slice(0, i));
        if (i >= title.length) window.clearInterval(typer);
      }, 28);
    }
    const started = Date.now();
    const tick = window.setInterval(() => setElapsed(Math.round((Date.now() - started) / 1000)), 1000);
    let done = false;
    const onScroll = () => {
      const root = document.scrollingElement || document.documentElement;
      const max = root.scrollHeight - root.clientHeight;
      if (max > 0 && root.scrollTop / max > 0.92 && !done) {
        done = true;
        setClosed(true);
        markRead(slug);
        if (slug === "alcance") unlock("scope");
        const seconds = Math.round((Date.now() - started) / 1000);
        if (seconds < estimateSeconds(estimate)) unlock("fast");
        window.dispatchEvent(new Event("skull-bite"));
      }
    };
    document.addEventListener("scroll", onScroll, { passive: true });
    const patient = window.setTimeout(() => unlock("patient"), 5 * 60 * 1000);
    return () => {
      window.clearInterval(typer);
      window.clearInterval(tick);
      document.removeEventListener("scroll", onScroll);
      window.clearTimeout(patient);
    };
  }, [slug, title, estimate]);

  function saveNote(value: string) {
    setNote(value);
    const save = load();
    save.notes[slug] = value;
    write(save);
  }

  function exportNotes() {
    const blob = new Blob([note], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = names.length === 1 ? names[0] : `${slug}.md`;
    link.click();
    URL.revokeObjectURL(url);
    addXp(5, "notes");
  }

  async function takeFiles(files: FileList | File[]) {
    const list = [...files].filter(isNoteFile);
    if (!list.length) {
      setMdError(es ? "Solo leo .md, .markdown o .txt." : "I only read .md, .markdown, or .txt.");
      return;
    }
    if (list.some((file) => file.size > MAX_FILE)) {
      setMdError(es ? "Ese archivo pesa más de 200 KB." : "That file is over 200 KB.");
      return;
    }
    const sources = await Promise.all(list.map((file) => file.text()));
    const parsed = sources.map((source, index) => ({ name: list[index]?.name ?? "nota.md", doc: parseMd(source) }));
    const empty = parsed.every((item) => !item.doc.title && item.doc.blocks.length === 0);
    if (empty) {
      setMdError(es ? "Ese archivo no trae texto." : "That file has no text.");
      return;
    }
    setMdError("");
    setNames(parsed.map((item) => item.name));
    setBundle(parsed);
    setView("read");
    saveNote(sources.join("\n\n"));
  }

  function toggleShut() {
    setShut((value) => {
      const next = !value;
      sessionStorage.setItem(FLOAT_KEY, next ? "1" : "0");
      return next;
    });
  }

  const docs = bundle ?? (note.trim() ? [{ name: `${slug}.md`, doc }] : []);

  return (
    <>
      <div className="post-play">
        <p className="type-title" aria-hidden="true">{typed}<span className="caret">▌</span></p>
        <p className="lens" aria-hidden="true">( O )--</p>
        <button type="button" className="hit" onClick={() => setKid((value) => !value)}>
          {es ? "Como si tuviera 5" : "Like I'm five"}
        </button>
        {kid && <p>{es ? "Es una idea, no un procedimiento. Si no es tuyo, no lo abras." : "It is an idea, not a procedure. If it is not yours, do not open it."}</p>}
        {closed && <p className="case-line">CASO CERRADO</p>}
        <div
          className={drag ? "note-pad is-drag" : "note-pad"}
          onDragOver={(event) => {
            event.preventDefault();
            setDrag(true);
          }}
          onDragLeave={() => setDrag(false)}
          onDrop={(event) => {
            event.preventDefault();
            setDrag(false);
            if (event.dataTransfer.files.length) void takeFiles(event.dataTransfer.files);
          }}
        >
          <div className="note-pad-bar">
            <span>{es ? "Tus notas" : "Your notes"}</span>
            <label className="hit">
              {es ? "Subir .md" : "Upload .md"}
              <input
                className="file-input"
                type="file"
                accept=".md,.markdown,.txt,text/markdown,text/plain"
                multiple
                onChange={(event) => {
                  const files = event.target.files;
                  if (files?.length) void takeFiles(files);
                  event.target.value = "";
                }}
              />
            </label>
            <button
              type="button"
              className={view === "read" ? "hit hit-fill" : "hit"}
              aria-pressed={view === "read"}
              onClick={() => setView((value) => (value === "read" ? "src" : "read"))}
            >
              {view === "read" ? (es ? "Fuente" : "Source") : (es ? "Leer" : "Read")}
            </button>
          </div>
          <p className="note-pad-hint">
            {es ? "Se interpreta en este navegador. El archivo no se envía." : "Interpreted in this browser. The file is not sent."}
          </p>
          {names.length > 0 && <p className="note-pad-files">{names.join(" · ")}</p>}
          {mdError && <p className="note-pad-error" role="alert">{mdError}</p>}
          {view === "read" ? (
            docs.length > 0 ? (
              docs.map((item, index) => <MarkdownView key={`${item.name}-${index}`} doc={item.doc} />)
            ) : (
              <p className="note-pad-hint">{es ? "Suelta un .md aquí, o escribe y pulsa Leer." : "Drop a .md here, or write and press Read."}</p>
            )
          ) : (
            <textarea
              value={note}
              aria-label={es ? "Tus notas" : "Your notes"}
              placeholder={es ? "Escribe o pega markdown…" : "Write or paste markdown…"}
              onChange={(event) => {
                setBundle(null);
                setNames([]);
                saveNote(event.target.value);
              }}
            />
          )}
        </div>
        <p className="moth-thread">{es ? "La polilla del relé dejó una miga en este expediente." : "The relay moth left a crumb in this file."}</p>
      </div>
      <aside className={shut ? "read-float is-shut" : "read-float"} aria-label={es ? "Tiempo de lectura" : "Reading time"}>
        <span className="read-float-stripe" aria-hidden="true" />
        <PixelMoth reduced={reduced} />
        <div className="read-float-copy">
          <p className="read-float-kicker">{es ? "Llevas" : "Spent"}</p>
          <p className="read-float-time">{clock(elapsed)}</p>
          <p className="read-float-est">{estimate}</p>
          <span className="read-meter" aria-hidden="true">
            {Array.from({ length: 8 }, (_, index) => (
              <i key={index} className={index < filled ? "on" : ""} />
            ))}
          </span>
          {closed && <p className="read-float-closed">CASO CERRADO</p>}
          <button type="button" className="hit hit-fill" onClick={exportNotes}>
            {es ? "Exportar notas" : "Export notes"}
          </button>
        </div>
        <button
          type="button"
          className="read-float-min"
          aria-expanded={!shut}
          aria-label={shut ? (es ? "Abrir el contador" : "Open the timer") : (es ? "Plegar el contador" : "Fold the timer")}
          onClick={toggleShut}
        >
          {shut ? "+" : "–"}
        </button>
      </aside>
    </>
  );
}
