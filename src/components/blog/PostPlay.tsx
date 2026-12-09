import { useEffect, useState } from "react";
import { say, type Locale } from "../../i18n/locales";
import { markRead, noteOpen, unlock } from "../../lib/game";
import PixelMoth from "./PixelMoth";

const FLOAT_KEY = "notnomoro-read-float";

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

export default function PostPlay({
  slug,
  locale,
  estimate,
}: {
  slug: string;
  locale: Locale;
  estimate: string;
}) {
  const [elapsed, setElapsed] = useState(0);
  const [closed, setClosed] = useState(false);
  const [shut, setShut] = useState(false);
  const [reduced, setReduced] = useState(false);
  const label = (es: string, en: string, ru: string) => say(locale, es, en, ru);
  const goal = estimateSeconds(estimate);
  const filled = goal > 0 ? Math.min(8, Math.round((elapsed / goal) * 8)) : 0;

  useEffect(() => {
    noteOpen(slug);
    setShut(sessionStorage.getItem(FLOAT_KEY) === "1");
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(motion.matches);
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
      window.clearInterval(tick);
      document.removeEventListener("scroll", onScroll);
      window.clearTimeout(patient);
    };
  }, [slug, estimate]);

  function toggleShut() {
    setShut((value) => {
      const next = !value;
      sessionStorage.setItem(FLOAT_KEY, next ? "1" : "0");
      return next;
    });
  }

  return (
    <>
      <aside className={shut ? "read-float is-shut" : "read-float"} aria-label={label("Tiempo de lectura", "Reading time", "Время чтения")}>
        <span className="read-float-stripe" aria-hidden="true" />
        <PixelMoth reduced={reduced} />
        <div className="read-float-copy">
          <p className="read-float-kicker">{label("Llevas", "Spent", "Прошло")}</p>
          <p className="read-float-time">{clock(elapsed)}</p>
          <p className="read-float-est">{estimate}</p>
          <span className="read-meter" aria-hidden="true">
            {Array.from({ length: 8 }, (_, index) => (
              <i key={index} className={index < filled ? "on" : ""} />
            ))}
          </span>
          {closed && <p className="read-float-closed">CASO CERRADO</p>}
        </div>
        <button
          type="button"
          className="read-float-min"
          aria-expanded={!shut}
          aria-label={shut ? label("Abrir el contador", "Open the timer", "Открыть счётчик") : label("Plegar el contador", "Fold the timer", "Свернуть счётчик")}
          onClick={toggleShut}
        >
          {shut ? "+" : "–"}
        </button>
      </aside>
    </>
  );
}
