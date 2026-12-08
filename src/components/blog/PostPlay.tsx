import { useEffect, useState } from "react";
import { addXp, load, markRead, noteOpen, unlock, write } from "../../lib/game";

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
  const es = locale === "es";

  useEffect(() => {
    noteOpen(slug);
    const save = load();
    setNote(save.notes[slug] ?? "");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setTyped(title);
    } else {
      let i = 0;
      const id = window.setInterval(() => {
        i += 1;
        setTyped(title.slice(0, i));
        if (i >= title.length) window.clearInterval(id);
      }, 28);
    }
    const started = Date.now();
    const tick = window.setInterval(() => setElapsed(Math.round((Date.now() - started) / 1000)), 1000);
    const onScroll = () => {
      const root = document.scrollingElement || document.documentElement;
      const max = root.scrollHeight - root.clientHeight;
      if (max > 0 && root.scrollTop / max > 0.92 && !closed) {
        setClosed(true);
        markRead(slug);
        if (slug === "alcance") unlock("scope");
        const seconds = Math.round((Date.now() - started) / 1000);
        const estimateSeconds = estimate.includes("min")
          ? Number(estimate.replace(/[^\d]/g, "")) * 60
          : Number(estimate.replace(/[^\d]/g, ""));
        if (seconds < estimateSeconds) unlock("fast");
        window.dispatchEvent(new Event("skull-bite"));
      }
    };
    document.addEventListener("scroll", onScroll, { passive: true });
    const patient = window.setTimeout(() => unlock("patient"), 5 * 60 * 1000);
    return () => {
      window.clearInterval(tick);
      document.removeEventListener("scroll", onScroll);
      window.clearTimeout(patient);
    };
  }, [slug, title, estimate, closed]);

  return (
    <div className="post-play">
      <p className="type-title" aria-hidden="true">{typed}<span className="caret">▌</span></p>
      <p className="lens" aria-hidden="true">( O )--</p>
      <button type="button" className="hit" onClick={() => setKid((value) => !value)}>
        {es ? "Como si tuviera 5" : "Like I'm five"}
      </button>
      {kid && <p>{es ? "Es una idea, no un procedimiento. Si no es tuyo, no lo abras." : "It is an idea, not a procedure. If it is not yours, do not open it."}</p>}
      <p>{es ? "Llevas" : "You have spent"} {elapsed}s · {estimate}</p>
      {closed && <p>CASO CERRADO</p>}
      <label>
        {es ? "Tus notas" : "Your notes"}
        <textarea
          value={note}
          onChange={(event) => {
            const value = event.target.value;
            setNote(value);
            const save = load();
            save.notes[slug] = value;
            write(save);
          }}
        />
      </label>
      <button
        type="button"
        className="hit"
        onClick={() => {
          const blob = new Blob([note], { type: "text/markdown" });
          const url = URL.createObjectURL(blob);
          const link = document.createElement("a");
          link.href = url;
          link.download = `${slug}.md`;
          link.click();
          URL.revokeObjectURL(url);
          addXp(5, "notes");
        }}
      >
        {es ? "Exportar notas" : "Export notes"}
      </button>
      <p className="moth-thread">{es ? "La polilla del relé dejó una miga en este expediente." : "The relay moth left a crumb in this file."}</p>
    </div>
  );
}
