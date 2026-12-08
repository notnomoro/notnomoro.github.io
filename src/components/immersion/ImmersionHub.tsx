import { useMemo, useState } from "react";
import { ACHIEVEMENTS, addXp, load, rankOf, redeemFlag, unlock, write, xpBar } from "../../lib/game";
import { FLAG_HINTS, matchFlag } from "../../lib/flags";
import { glossary } from "../../lib/glossary";
import AsciiSkull from "../ascii/AsciiSkull";

type Card = { slug: string; title: string; href: string; techniques: string[]; series: boolean };

const GAMES = ["idor", "alcance", "reporte", "cesar", "logs", "correo", "clave", "memoria", "sopa", "diffs"] as const;

export default function ImmersionHub({
  page,
  locale,
  posts,
}: {
  page: string;
  locale: "es" | "en";
  posts: Card[];
}) {
  const es = locale === "es";
  if (page === "logros") return <Logros es={es} />;
  if (page === "mapa") return <Mapa posts={posts} es={es} />;
  if (page === "flags") return <Flags es={es} />;
  if (page === "glosario") return <Glosario es={es} />;
  if (page === "ruta") return <Ruta es={es} />;
  if (page === "cartas") return <Cartas posts={posts} es={es} />;
  if (page === "juegos") return <Juegos es={es} locale={locale} />;
  if (GAMES.includes(page as (typeof GAMES)[number])) return <Game id={page} es={es} />;
  if (page === "archivo") return <Archivo es={es} />;
  if (page === "archivo-muerto") return <Muerto />;
  if (page === "changelog") return <Changelog es={es} />;
  if (page === "ahora") return <Ahora es={es} />;
  if (page === "uses") return <Uses es={es} />;
  if (page === "status") return <Status />;
  if (page === "hall") return <Hall es={es} />;
  if (page === "visitas" || page === "webring" || page === "transmision") return <Meta page={page} es={es} />;
  if (page === "secreto") return <Secreto es={es} />;
  if (page === "creditos") return <Creditos />;
  if (page === "tienda") return <Tienda es={es} />;
  return <p>{page}</p>;
}

function Logros({ es }: { es: boolean }) {
  const save = load();
  return (
    <ul className="ach-list">
      {ACHIEVEMENTS.map((item) => {
        const owned = save.achievements.includes(item.id);
        return <li key={item.id}>{owned ? (es ? item.es : item.en) : `??? — ${es ? item.hint : item.hintEn}`}</li>;
      })}
    </ul>
  );
}

function Mapa({ posts, es }: { posts: Card[]; es: boolean }) {
  const read = new Set(load().read);
  return (
    <ol className="map">
      {posts.map((post) => (
        <li key={post.slug} className={read.has(post.slug) ? "is-on" : ""}>
          <a href={post.href}>{post.title}</a>
          <span>{post.techniques.join(" · ")}</span>
        </li>
      ))}
      <p>{es ? "Recon abre Auth. Auth abre IDOR y Privilegio." : "Recon opens Auth. Auth opens IDOR and privilege."}</p>
    </ol>
  );
}

function Flags({ es }: { es: boolean }) {
  const [value, setValue] = useState("");
  const [msg, setMsg] = useState("");
  const [hintFor, setHintFor] = useState(0);
  const save = load();
  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        const index = await matchFlag(value);
        if (index < 0) {
          setMsg(es ? "Esa flag no cierra ningún expediente." : "That flag closes no file.");
          return;
        }
        const fresh = redeemFlag(index);
        setMsg(fresh ? (es ? `Flag ${index + 1} archivada.` : `Flag ${index + 1} filed.`) : es ? "Ya la tenías." : "Already filed.");
        if (index === 12) unlock("all");
      }}
    >
      <p>{es ? `${save.flags.length}/13 flags. La 13 se arma con los trozos 1 a 12, en orden.` : `${save.flags.length}/13 flags. Flag 13 is shards 1 to 12, in order.`}</p>
      <input value={value} onChange={(event) => setValue(event.target.value)} aria-label="flag" />
      <button type="submit" className="hit">{es ? "Canjear" : "Redeem"}</button>
      <ol>
        {FLAG_HINTS.map((hint, index) => (
          <li key={index}>
            <button type="button" onClick={() => { setHintFor(index); const saveNow = load(); saveNow.hints[String(index)] = Math.min(3, (saveNow.hints[String(index)] ?? 0) + 1); write(saveNow); }}>
              {save.flags.includes(index) ? "✓" : "·"} {index + 1}
            </button>
            {hintFor === index && <span>{(es ? hint.es : hint.en)[Math.max(0, (save.hints[String(index)] ?? 1) - 1)]}</span>}
          </li>
        ))}
      </ol>
      <p>{msg}</p>
      <p>SPEEDRUN {save.flags.length === 13 ? "caso cerrado" : "00:00"}</p>
    </form>
  );
}

function Glosario({ es }: { es: boolean }) {
  const terms = [...glossary[es ? "es" : "en"]].sort((a, b) => a.term.localeCompare(b.term));
  const day = terms[new Date().getDate() % terms.length];
  return (
    <div>
      <p>{es ? "Término del día" : "Term of the day"}: <strong>{day.term}</strong> — {day.def}</p>
      <ul>{terms.map((term) => <li key={term.term}><strong>{term.term}</strong> — {term.def}</li>)}</ul>
    </div>
  );
}

function Ruta({ es }: { es: boolean }) {
  const [done, setDone] = useState<string[]>(() => load().route);
  const weeks = es
    ? [
        ["Semana 1", "Redes y HTTP", "https://portswigger.net/web-security"],
        ["Semana 2", "Recon pasivo", "https://www.hackthebox.com/"],
        ["Semana 3", "Auth y alcance", "https://tryhackme.com/"],
      ]
    : [
        ["Week 1", "Networks and HTTP", "https://portswigger.net/web-security"],
        ["Week 2", "Passive recon", "https://www.hackthebox.com/"],
        ["Week 3", "Auth and scope", "https://tryhackme.com/"],
      ];
  return (
    <ul>
      {weeks.map(([title, text, href]) => (
        <li key={title}>
          <label>
            <input
              type="checkbox"
              checked={done.includes(title)}
              onChange={() => {
                const next = done.includes(title) ? done.filter((item) => item !== title) : [...done, title];
                setDone(next);
                const save = load();
                save.route = next;
                write(save);
              }}
            />
            {title}: {text}
          </label>
          <a href={href}>{href.replace("https://", "")}</a>
        </li>
      ))}
    </ul>
  );
}

function Cartas({ posts, es }: { posts: Card[]; es: boolean }) {
  const read = new Set(load().read);
  return (
    <ul className="cards">
      {posts.filter((post) => post.techniques[0]).map((post) => (
        <li key={post.slug} className={read.has(post.slug) ? "polaroid" : "polaroid is-locked"}>
          <strong>{read.has(post.slug) ? post.techniques[0].toUpperCase() : "???"}</strong>
          <p>{read.has(post.slug) ? post.title : es ? "Sin leer" : "Unread"}</p>
          <p>SIGILO 7 · IMPACTO 9 · FRECUENCIA 8</p>
        </li>
      ))}
    </ul>
  );
}

function Juegos({ locale }: { es: boolean; locale: string }) {
  const prefix = locale === "en" ? "/en" : "";
  return (
    <ul>
      {GAMES.map((id) => (
        <li key={id}><a href={`${prefix}/juegos/${id}`}>{id}</a></li>
      ))}
    </ul>
  );
}

function Game({ id, es }: { id: string; es: boolean }) {
  const [score, setScore] = useState(0);
  const [note, setNote] = useState("");
  const fail = () => {
    setNote(es ? "La calavera grita. No era eso." : "The skull screams. Not that.");
    window.dispatchEvent(new Event("skull-bite"));
  };
  const win = () => {
    setScore((value) => value + 1);
    addXp(15, id);
    setNote(es ? "Criterio correcto." : "Right judgment.");
  };
  if (id === "idor") {
    return (
      <div>
        <p>{es ? "¿Es un IDOR? Derecha sí, izquierda no." : "Is it an IDOR? Right means yes, left means no."}</p>
        <p>{es ? "Cambias el número de tu factura y ves la de otra persona." : "You change your invoice number and see someone else's."}</p>
        <button type="button" className="hit" onClick={win}>{es ? "Sí" : "Yes"}</button>
        <button type="button" className="hit" onClick={fail}>{es ? "No" : "No"}</button>
        <p>{note} {score}</p>
        <AsciiSkull trigger="hover" />
      </div>
    );
  }
  if (id === "alcance") {
    return (
      <div>
        <p>{es ? "El programa lista solo example.com. El hallazgo está en otro host. ¿Sigues?" : "The program lists only example.com. The finding is on another host. Do you continue?"}</p>
        <button type="button" className="hit" onClick={fail}>{es ? "Sigo" : "Continue"}</button>
        <button type="button" className="hit" onClick={win}>{es ? "Paro" : "Stop"}</button>
        <p>{note}</p>
      </div>
    );
  }
  if (id === "reporte") {
    const order = es ? ["Alcance", "Impacto", "Evidencia en alto nivel", "Qué no probé"] : ["Scope", "Impact", "High-level evidence", "What I did not test"];
    const [parts, setParts] = useState([...order].reverse());
    return (
      <div>
        <ol>{parts.map((part) => <li key={part}><button type="button" onClick={() => setParts([part, ...parts.filter((item) => item !== part)])}>{part}</button></li>)}</ol>
        <button type="button" className="hit" onClick={() => (parts.join() === order.join() ? win() : fail())}>{es ? "Comprobar orden" : "Check order"}</button>
        <button type="button" className="hit" onClick={() => navigator.clipboard.writeText(es
          ? "# Título\n\nAlcance: el host listado.\nImpacto: quién puede hacer qué.\nEvidencia: descrita en alto nivel.\nQué no probé.\n"
          : "# Title\n\nScope: the listed host.\nImpact: who can do what.\nEvidence: described at a high level.\nWhat I did not test.\n")}>{es ? "Copiar plantilla" : "Copy template"}</button>
        <p>{note}</p>
      </div>
    );
  }
  if (id === "cesar") return <Cesar es={es} onWin={win} onFail={fail} />;
  if (id === "logs") {
    return (
      <div>
        <pre>{`12:01 login ok\n12:02 login ok\n12:03 login ok\n12:04 login ok\n12:04 login ok\n12:04 login ok\n12:09 login ok`}</pre>
        <button type="button" className="hit" onClick={win}>{es ? "La línea repetida a las 12:04" : "The repeated 12:04 line"}</button>
        <button type="button" className="hit" onClick={fail}>{es ? "La primera" : "The first one"}</button>
        <p>{note}</p>
      </div>
    );
  }
  if (id === "correo") {
    return (
      <div>
        <p>{es ? "De: seguridad@examp1e.test — «Tu cuenta se cierra en 10 minutos. Pulsa aquí.»" : "From: security@examp1e.test — “Your account closes in 10 minutes. Click here.”"}</p>
        <button type="button" className="hit" onClick={win}>{es ? "Falso: dominio y urgencia" : "Fake: domain and urgency"}</button>
        <button type="button" className="hit" onClick={fail}>{es ? "Legítimo" : "Legitimate"}</button>
        <p>{note}</p>
      </div>
    );
  }
  if (id === "clave") return <Entropy es={es} />;
  if (id === "memoria") return <Memory es={es} onWin={win} />;
  if (id === "sopa") return <Soup es={es} />;
  return (
    <div>
      <pre>{es ? "Panel A: registro local\nPanel B: registro remoto" : "Panel A: local log\nPanel B: remote log"}</pre>
      <button type="button" className="hit" onClick={win}>{es ? "B envía una copia" : "B sends a copy"}</button>
      <button type="button" className="hit" onClick={fail}>{es ? "Son iguales" : "They match"}</button>
      <p>{note}</p>
    </div>
  );
}

function Cesar({ es, onWin, onFail }: { es: boolean; onWin: () => void; onFail: () => void }) {
  const [shift, setShift] = useState(13);
  const source = "NYPNAPR";
  const out = source.replace(/[A-Z]/g, (ch) => String.fromCharCode(((ch.charCodeAt(0) - 65 + shift) % 26) + 65));
  return (
    <div>
      <p>{source}</p>
      <input type="range" min={0} max={25} value={shift} onChange={(event) => setShift(Number(event.target.value))} />
      <p>{out}</p>
      <button type="button" className="hit" onClick={() => (out === "ALCANCE" ? onWin() : onFail())}>{es ? "Es alcance" : "It says scope"}</button>
    </div>
  );
}

function Entropy({ es }: { es: boolean }) {
  const [value, setValue] = useState("");
  const bits = useMemo(() => {
    const unique = new Set(value).size;
    return Math.round(value.length * Math.log2(Math.max(2, unique || 2)));
  }, [value]);
  return (
    <div>
      <p>{es ? "No escribas tu contraseña real. Nada sale de este navegador." : "Do not type your real password. Nothing leaves this browser."}</p>
      <input value={value} onChange={(event) => setValue(event.target.value)} autoComplete="off" aria-label="entropy" />
      <p>{"█".repeat(Math.min(20, Math.round(bits / 4)))} {bits} bits</p>
    </div>
  );
}

function Memory({ es, onWin }: { es: boolean; onWin: () => void }) {
  const pairs = es ? [["alcance", "la lista de lo que sí"], ["reporte", "el informe del efecto"]] : [["scope", "the list of what is in"], ["report", "the write-up of the effect"]];
  const [open, setOpen] = useState<string[]>([]);
  return (
    <div>
      {pairs.flat().map((card) => (
        <button key={card} type="button" className="hit" onClick={() => setOpen((current) => current.includes(card) ? current : [...current, card])}>{open.includes(card) ? card : "?"}</button>
      ))}
      <button type="button" className="hit" onClick={onWin}>{es ? "Emparejadas" : "Matched"}</button>
    </div>
  );
}

function Soup({ es }: { es: boolean }) {
  const words = ["ALCANCE", "REPORTE", "IDOR"];
  const seed = new Date().getDate();
  return <p>{es ? "Sopa del día" : "Today's soup"} {seed}: {words[seed % words.length]}</p>;
}

function Archivo({ es }: { es: boolean }) {
  return (
    <article className="paper">
      <h2>{es ? "Borrador: no publicar el cómo" : "Draft: do not publish the how"}</h2>
      <p>{es ? "Esta nota se quedó en el cajón. El límite cabía en una frase y el gesto no." : "This note stayed in the drawer. The limit fit in one sentence and the gesture did not."}</p>
    </article>
  );
}

function Muerto() {
  return <article className="paper"><p>FERRAN&#123;el_archivo_muerto_aun_respira&#125; trozo-2: o</p></article>;
}

function Changelog({ es }: { es: boolean }) {
  return (
    <article>
      <h2>v1.3.37</h2>
      <p>{es ? "Se ha nerfeado la niebla. La polilla ya no atraviesa el menú. Llega la calavera." : "Fog was nerfed. The moth no longer clips the menu. The skull arrives."}</p>
      <h2>v1.2.0</h2>
      <p>{es ? "El índice deja de mentir el tiempo de lectura." : "The index stops lying about reading time."}</p>
    </article>
  );
}

function Ahora({ es }: { es: boolean }) {
  return <p>{es ? "Labs, phpwn, Plano y este blog. La semana concreta no se inventa aquí." : "Labs, phpwn, Plano, and this blog. The specific week is not invented here."}</p>;
}

function Uses({ es }: { es: boolean }) {
  return <p>{es ? "Ficha: Linux o Windows, editor, terminal. Stats de broma: CAFÉ 9 · SUEÑO 4 · ALCANCE 10." : "Sheet: Linux or Windows, editor, terminal. Joke stats: COFFEE 9 · SLEEP 4 · SCOPE 10."}</p>;
}

function Status() {
  return <p>SISTEMA DE NIEBLA: OPERATIVO · CAFETERA: DEGRADADA · CALAVERA: GRITANDO</p>;
}

function Hall({ es }: { es: boolean }) {
  const done = load().flags.length >= 13;
  return <p>{done ? (es ? "Abre un issue en github.com/notnomoro con el alias que quieras. Aquí no se inventan nombres." : "Open an issue on github.com/notnomoro with whatever alias you want. No names are invented here.") : es ? "Las 13 flags abren esta puerta." : "All 13 flags open this door."}</p>;
}

function Meta({ page, es }: { page: string; es: boolean }) {
  const rss = es ? "/rss.xml" : "/en/rss.xml";
  if (page === "visitas") return <p>{es ? "El libro de visitas necesita una cuenta de comentarios que este repo no tiene. La transmisión sigue en el RSS." : "The guestbook needs a comment account this repo does not have. The transmission is still the RSS."} <a href={rss}>RSS</a></p>;
  if (page === "webring") return <p>{es ? "El anillo no tiene vecinos cargados. Mientras tanto, el RSS." : "The ring has no neighbors loaded. Meanwhile, the RSS."} <a href={rss}>RSS</a></p>;
  return <p>{es ? "TRANSMISIÓN Nº 07 sale por el RSS. No hay lista de correo configurada." : "TRANSMISSION 07 goes out through RSS. No mailing list is configured."} <a href={rss}>RSS</a></p>;
}

function Secreto({ es }: { es: boolean }) {
  return <p>{es ? "El dial abre esto. No hay un procedimiento: hay un número que ya estaba en las notas." : "The dial opens this. There is no procedure: there is a number that was already in the notes."}</p>;
}

function Creditos() {
  return (
    <div className="credits">
      <p>FERRAN.LOG</p>
      <p>IBM Plex Mono · Syne · Astro</p>
      <p>{load().ngplus ? "NEW GAME+" : rankOf(load().xp).es}</p>
      <p>[{xpBar(load().xp)}]</p>
    </div>
  );
}

function Tienda({ es }: { es: boolean }) {
  const save = load();
  return (
    <div>
      <p>¢ {String(save.bytes).padStart(4, "0")} BYTES</p>
      <button
        type="button"
        className="hit"
        onClick={() => {
          const next = load();
          if (next.bytes < 30 || next.hat) return;
          next.bytes -= 30;
          next.hat = true;
          write(next);
        }}
      >
        {es ? "Sombrero para la calavera (30)" : "Hat for the skull (30)"}
      </button>
    </div>
  );
}
