import { useMemo, useState } from "react";
import { getLocalizedPath, say, type Locale } from "../../i18n/locales";
import { ACHIEVEMENTS, achievementHint, achievementLabel, addXp, load, rankLabel, rankOf, redeemFlag, unlock, write, xpBar } from "../../lib/game";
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
  locale: Locale;
  posts: Card[];
}) {
  if (page === "logros") return <Logros locale={locale} />;
  if (page === "mapa") return <Mapa posts={posts} locale={locale} />;
  if (page === "flags") return <Flags locale={locale} />;
  if (page === "glosario") return <Glosario locale={locale} />;
  if (page === "ruta") return <Ruta locale={locale} />;
  if (page === "cartas") return <Cartas posts={posts} locale={locale} />;
  if (page === "juegos") return <Juegos locale={locale} />;
  if (GAMES.includes(page as (typeof GAMES)[number])) return <Game id={page} locale={locale} />;
  if (page === "archivo") return <Archivo locale={locale} />;
  if (page === "archivo-muerto") return <Muerto />;
  if (page === "changelog") return <Changelog locale={locale} />;
  if (page === "ahora") return <Ahora locale={locale} />;
  if (page === "uses") return <Uses locale={locale} />;
  if (page === "status") return <Status />;
  if (page === "hall") return <Hall locale={locale} />;
  if (page === "visitas" || page === "webring" || page === "transmision") return <Meta page={page} locale={locale} />;
  if (page === "secreto") return <Secreto locale={locale} />;
  if (page === "creditos") return <Creditos locale={locale} />;
  if (page === "tienda") return <Tienda locale={locale} />;
  return <p>{page}</p>;
}

function Logros({ locale }: { locale: Locale }) {
  const save = load();
  return (
    <ul className="ach-list">
      {ACHIEVEMENTS.map((item) => {
        const owned = save.achievements.includes(item.id);
        return <li key={item.id}>{owned ? achievementLabel(locale, item) : `??? — ${achievementHint(locale, item)}`}</li>;
      })}
    </ul>
  );
}

function Mapa({ posts, locale }: { posts: Card[]; locale: Locale }) {
  const read = new Set(load().read);
  return (
    <ol className="map">
      {posts.map((post) => (
        <li key={post.slug} className={read.has(post.slug) ? "is-on" : ""}>
          <a href={post.href}>{post.title}</a>
          <span>{post.techniques.join(" · ")}</span>
        </li>
      ))}
      <p>{say(locale, "Recon abre Auth. Auth abre IDOR y Privilegio.", "Recon opens Auth. Auth opens IDOR and privilege.", "Recon открывает Auth. Auth открывает IDOR и привилегии.")}</p>
    </ol>
  );
}

function Flags({ locale }: { locale: Locale }) {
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
          setMsg(say(locale, "Esa flag no cierra ningún expediente.", "That flag closes no file.", "Этот флаг не закрывает ни одного дела."));
          return;
        }
        const fresh = redeemFlag(index);
        setMsg(fresh ? say(locale, `Flag ${index + 1} archivada.`, `Flag ${index + 1} filed.`, `Флаг ${index + 1} в архиве.`) : say(locale, "Ya la tenías.", "Already filed.", "Он уже у тебя."));
        if (index === 12) unlock("all");
      }}
    >
      <p>{say(locale, `${save.flags.length}/13 flags. La 13 se arma con los trozos 1 a 12, en orden.`, `${save.flags.length}/13 flags. Flag 13 is shards 1 to 12, in order.`, `${save.flags.length}/13 флагов. 13-й собирается из кусков 1–12, по порядку.`)}</p>
      <input value={value} onChange={(event) => setValue(event.target.value)} aria-label="flag" />
      <button type="submit" className="hit">{say(locale, "Canjear", "Redeem", "Обменять")}</button>
      <ol>
        {FLAG_HINTS.map((hint, index) => (
          <li key={index}>
            <button type="button" onClick={() => { setHintFor(index); const saveNow = load(); saveNow.hints[String(index)] = Math.min(3, (saveNow.hints[String(index)] ?? 0) + 1); write(saveNow); }}>
              {save.flags.includes(index) ? "✓" : "·"} {index + 1}
            </button>
            {hintFor === index && <span>{(locale === "es" ? hint.es : hint.en)[Math.max(0, (save.hints[String(index)] ?? 1) - 1)]}</span>}
          </li>
        ))}
      </ol>
      <p>{msg}</p>
      <p>SPEEDRUN {save.flags.length === 13 ? "caso cerrado" : "00:00"}</p>
    </form>
  );
}

function Glosario({ locale }: { locale: Locale }) {
  const terms = [...glossary[locale]].sort((a, b) => a.term.localeCompare(b.term, locale));
  const day = terms[new Date().getDate() % terms.length];
  return (
    <div>
      <p>{say(locale, "Término del día", "Term of the day", "Термин дня")}: <strong>{day.term}</strong> — {day.def}</p>
      <ul>{terms.map((term) => <li key={term.term}><strong>{term.term}</strong> — {term.def}</li>)}</ul>
    </div>
  );
}

function Ruta({ locale }: { locale: Locale }) {
  const [done, setDone] = useState<string[]>(() => load().route);
  const weeks = locale === "es"
    ? [
        ["Semana 1", "Redes y HTTP", "https://portswigger.net/web-security"],
        ["Semana 2", "Recon pasivo", "https://www.hackthebox.com/"],
        ["Semana 3", "Auth y alcance", "https://tryhackme.com/"],
      ]
    : locale === "ru"
      ? [
          ["Неделя 1", "Сети и HTTP", "https://portswigger.net/web-security"],
          ["Неделя 2", "Пассивная разведка", "https://www.hackthebox.com/"],
          ["Неделя 3", "Auth и скоуп", "https://tryhackme.com/"],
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

function Cartas({ posts, locale }: { posts: Card[]; locale: Locale }) {
  const read = new Set(load().read);
  return (
    <ul className="cards">
      {posts.filter((post) => post.techniques[0]).map((post) => (
        <li key={post.slug} className={read.has(post.slug) ? "polaroid" : "polaroid is-locked"}>
          <strong>{read.has(post.slug) ? post.techniques[0].toUpperCase() : "???"}</strong>
          <p>{read.has(post.slug) ? post.title : say(locale, "Sin leer", "Unread", "Не прочитано")}</p>
          <p>SIGILO 7 · IMPACTO 9 · FRECUENCIA 8</p>
        </li>
      ))}
    </ul>
  );
}

function Juegos({ locale }: { locale: Locale }) {
  return (
    <ul>
      {GAMES.map((id) => (
        <li key={id}><a href={getLocalizedPath(locale, `/juegos/${id}`)}>{id}</a></li>
      ))}
    </ul>
  );
}

function Game({ id, locale }: { id: string; locale: Locale }) {
  const [score, setScore] = useState(0);
  const [note, setNote] = useState("");
  const fail = () => {
    setNote(say(locale, "La calavera grita. No era eso.", "The skull screams. Not that.", "Череп орёт. Не то."));
    window.dispatchEvent(new Event("skull-bite"));
  };
  const win = () => {
    setScore((value) => value + 1);
    addXp(15, id);
    setNote(say(locale, "Criterio correcto.", "Right judgment.", "Верное суждение."));
  };
  if (id === "idor") {
    return (
      <div>
        <p>{say(locale, "¿Es un IDOR? Derecha sí, izquierda no.", "Is it an IDOR? Right means yes, left means no.", "Это IDOR? Справа — да, слева — нет.")}</p>
        <p>{say(locale, "Cambias el número de tu factura y ves la de otra persona.", "You change your invoice number and see someone else's.", "Меняешь номер своего счёта и видишь чужой.")}</p>
        <button type="button" className="hit" onClick={win}>{say(locale, "Sí", "Yes", "Да")}</button>
        <button type="button" className="hit" onClick={fail}>{say(locale, "No", "No", "Нет")}</button>
        <p>{note} {score}</p>
        <AsciiSkull trigger="hover" />
      </div>
    );
  }
  if (id === "alcance") {
    return (
      <div>
        <p>{say(locale, "El programa lista solo example.com. El hallazgo está en otro host. ¿Sigues?", "The program lists only example.com. The finding is on another host. Do you continue?", "Программа указывает только example.com. Находка на другом хосте. Продолжаешь?")}</p>
        <button type="button" className="hit" onClick={fail}>{say(locale, "Sigo", "Continue", "Продолжаю")}</button>
        <button type="button" className="hit" onClick={win}>{say(locale, "Paro", "Stop", "Стоп")}</button>
        <p>{note}</p>
      </div>
    );
  }
  if (id === "reporte") {
    const order = locale === "es"
      ? ["Alcance", "Impacto", "Evidencia en alto nivel", "Qué no probé"]
      : locale === "ru"
        ? ["Скоуп", "Воздействие", "Доказательство на верхнем уровне", "Что я не проверял"]
        : ["Scope", "Impact", "High-level evidence", "What I did not test"];
    const [parts, setParts] = useState([...order].reverse());
    return (
      <div>
        <ol>{parts.map((part) => <li key={part}><button type="button" onClick={() => setParts([part, ...parts.filter((item) => item !== part)])}>{part}</button></li>)}</ol>
        <button type="button" className="hit" onClick={() => (parts.join() === order.join() ? win() : fail())}>{say(locale, "Comprobar orden", "Check order", "Проверить порядок")}</button>
        <button type="button" className="hit" onClick={() => navigator.clipboard.writeText(say(locale,
          "# Título\n\nAlcance: el host listado.\nImpacto: quién puede hacer qué.\nEvidencia: descrita en alto nivel.\nQué no probé.\n",
          "# Title\n\nScope: the listed host.\nImpact: who can do what.\nEvidence: described at a high level.\nWhat I did not test.\n",
          "# Заголовок\n\nСкоуп: указанный хост.\nВоздействие: кто и что может сделать.\nДоказательство: описано на верхнем уровне.\nЧто я не проверял.\n"))}>{say(locale, "Copiar plantilla", "Copy template", "Копировать шаблон")}</button>
        <p>{note}</p>
      </div>
    );
  }
  if (id === "cesar") return <Cesar locale={locale} onWin={win} onFail={fail} />;
  if (id === "logs") {
    return (
      <div>
        <pre>{`12:01 login ok\n12:02 login ok\n12:03 login ok\n12:04 login ok\n12:04 login ok\n12:04 login ok\n12:09 login ok`}</pre>
        <button type="button" className="hit" onClick={win}>{say(locale, "La línea repetida a las 12:04", "The repeated 12:04 line", "Повтор строки в 12:04")}</button>
        <button type="button" className="hit" onClick={fail}>{say(locale, "La primera", "The first one", "Первая")}</button>
        <p>{note}</p>
      </div>
    );
  }
  if (id === "correo") {
    return (
      <div>
        <p>{say(locale, "De: seguridad@examp1e.test — «Tu cuenta se cierra en 10 minutos. Pulsa aquí.»", "From: security@examp1e.test — “Your account closes in 10 minutes. Click here.”", "От: seguridad@examp1e.test — «Твой аккаунт закроется через 10 минут. Жми сюда.»")}</p>
        <button type="button" className="hit" onClick={win}>{say(locale, "Falso: dominio y urgencia", "Fake: domain and urgency", "Фальшивка: домен и срочность")}</button>
        <button type="button" className="hit" onClick={fail}>{say(locale, "Legítimo", "Legitimate", "Настоящее")}</button>
        <p>{note}</p>
      </div>
    );
  }
  if (id === "clave") return <Entropy locale={locale} />;
  if (id === "memoria") return <Memory locale={locale} onWin={win} />;
  if (id === "sopa") return <Soup locale={locale} />;
  return (
    <div>
      <pre>{say(locale, "Panel A: registro local\nPanel B: registro remoto", "Panel A: local log\nPanel B: remote log", "Панель A: локальный журнал\nПанель B: удалённый журнал")}</pre>
      <button type="button" className="hit" onClick={win}>{say(locale, "B envía una copia", "B sends a copy", "B отправляет копию")}</button>
      <button type="button" className="hit" onClick={fail}>{say(locale, "Son iguales", "They match", "Они одинаковые")}</button>
      <p>{note}</p>
    </div>
  );
}

function Cesar({ locale, onWin, onFail }: { locale: Locale; onWin: () => void; onFail: () => void }) {
  const [shift, setShift] = useState(13);
  const source = "NYPNAPR";
  const out = source.replace(/[A-Z]/g, (ch) => String.fromCharCode(((ch.charCodeAt(0) - 65 + shift) % 26) + 65));
  return (
    <div>
      <p>{source}</p>
      <input type="range" min={0} max={25} value={shift} onChange={(event) => setShift(Number(event.target.value))} />
      <p>{out}</p>
      <button type="button" className="hit" onClick={() => (out === "ALCANCE" ? onWin() : onFail())}>{say(locale, "Es alcance", "It says scope", "Это скоуп")}</button>
    </div>
  );
}

function Entropy({ locale }: { locale: Locale }) {
  const [value, setValue] = useState("");
  const bits = useMemo(() => {
    const unique = new Set(value).size;
    return Math.round(value.length * Math.log2(Math.max(2, unique || 2)));
  }, [value]);
  return (
    <div>
      <p>{say(locale, "No escribas tu contraseña real. Nada sale de este navegador.", "Do not type your real password. Nothing leaves this browser.", "Не вводи настоящий пароль. Ничего не уходит из этого браузера.")}</p>
      <input value={value} onChange={(event) => setValue(event.target.value)} autoComplete="off" aria-label="entropy" />
      <p>{"█".repeat(Math.min(20, Math.round(bits / 4)))} {bits} bits</p>
    </div>
  );
}

function Memory({ locale, onWin }: { locale: Locale; onWin: () => void }) {
  const pairs = locale === "es"
    ? [["alcance", "la lista de lo que sí"], ["reporte", "el informe del efecto"]]
    : locale === "ru"
      ? [["скоуп", "список того, что можно"], ["отчёт", "записка об эффекте"]]
      : [["scope", "the list of what is in"], ["report", "the write-up of the effect"]];
  const [open, setOpen] = useState<string[]>([]);
  return (
    <div>
      {pairs.flat().map((card) => (
        <button key={card} type="button" className="hit" onClick={() => setOpen((current) => current.includes(card) ? current : [...current, card])}>{open.includes(card) ? card : "?"}</button>
      ))}
      <button type="button" className="hit" onClick={onWin}>{say(locale, "Emparejadas", "Matched", "Пары собраны")}</button>
    </div>
  );
}

function Soup({ locale }: { locale: Locale }) {
  const words = ["ALCANCE", "REPORTE", "IDOR"];
  const seed = new Date().getDate();
  return <p>{say(locale, "Sopa del día", "Today's soup", "Суп дня")} {seed}: {words[seed % words.length]}</p>;
}

function Archivo({ locale }: { locale: Locale }) {
  return (
    <article className="paper">
      <h2>{say(locale, "Borrador: no publicar el cómo", "Draft: do not publish the how", "Черновик: не публиковать как")}</h2>
      <p>{say(locale, "Esta nota se quedó en el cajón. El límite cabía en una frase y el gesto no.", "This note stayed in the drawer. The limit fit in one sentence and the gesture did not.", "Эта заметка осталась в ящике. Предел умещался в одну фразу, а жест — нет.")}</p>
    </article>
  );
}

function Muerto() {
  return <article className="paper"><p>FERRAN&#123;el_archivo_muerto_aun_respira&#125; trozo-2: o</p></article>;
}

function Changelog({ locale }: { locale: Locale }) {
  return (
    <article>
      <h2>v1.3.37</h2>
      <p>{say(locale, "Se ha nerfeado la niebla. La polilla ya no atraviesa el menú. Llega la calavera.", "Fog was nerfed. The moth no longer clips the menu. The skull arrives.", "Туман ослабили. Мотылёк больше не прорезает меню. Приходит череп.")}</p>
      <h2>v1.2.0</h2>
      <p>{say(locale, "El índice deja de mentir el tiempo de lectura.", "The index stops lying about reading time.", "Оглавление перестаёт врать про время чтения.")}</p>
    </article>
  );
}

function Ahora({ locale }: { locale: Locale }) {
  return <p>{say(locale, "Labs, phpwn, Plano y este blog. La semana concreta no se inventa aquí.", "Labs, phpwn, Plano, and this blog. The specific week is not invented here.", "Лабы, phpwn, Plano и этот блог. Конкретную неделю здесь не выдумывают.")}</p>;
}

function Uses({ locale }: { locale: Locale }) {
  return <p>{say(locale, "Ficha: Linux o Windows, editor, terminal. Stats de broma: CAFÉ 9 · SUEÑO 4 · ALCANCE 10.", "Sheet: Linux or Windows, editor, terminal. Joke stats: COFFEE 9 · SLEEP 4 · SCOPE 10.", "Карточка: Linux или Windows, редактор, терминал. Шуточные статы: КОФЕ 9 · СОН 4 · СКОУП 10.")}</p>;
}

function Status() {
  return <p>SISTEMA DE NIEBLA: OPERATIVO · CAFETERA: DEGRADADA · CALAVERA: GRITANDO</p>;
}

function Hall({ locale }: { locale: Locale }) {
  const done = load().flags.length >= 13;
  return <p>{done ? say(locale, "Abre un issue en github.com/notnomoro con el alias que quieras. Aquí no se inventan nombres.", "Open an issue on github.com/notnomoro with whatever alias you want. No names are invented here.", "Открой issue на github.com/notnomoro с любым псевдонимом. Имена здесь не выдумывают.") : say(locale, "Las 13 flags abren esta puerta.", "All 13 flags open this door.", "Все 13 флагов открывают эту дверь.")}</p>;
}

function Meta({ page, locale }: { page: string; locale: Locale }) {
  const rss = getLocalizedPath(locale, "/rss.xml");
  if (page === "visitas") return <p>{say(locale, "El libro de visitas necesita una cuenta de comentarios que este repo no tiene. La transmisión sigue en el RSS.", "The guestbook needs a comment account this repo does not have. The transmission is still the RSS.", "Гостевой книге нужен аккаунт комментариев, которого в этом репозитории нет. Передача идёт через RSS.")} <a href={rss}>RSS</a></p>;
  if (page === "webring") return <p>{say(locale, "El anillo no tiene vecinos cargados. Mientras tanto, el RSS.", "The ring has no neighbors loaded. Meanwhile, the RSS.", "В кольце нет загруженных соседей. Пока что — RSS.")} <a href={rss}>RSS</a></p>;
  return <p>{say(locale, "TRANSMISIÓN Nº 07 sale por el RSS. No hay lista de correo configurada.", "TRANSMISSION 07 goes out through RSS. No mailing list is configured.", "ПЕРЕДАЧА № 07 выходит через RSS. Список рассылки не настроен.")} <a href={rss}>RSS</a></p>;
}

function Secreto({ locale }: { locale: Locale }) {
  return <p>{say(locale, "El dial abre esto. No hay un procedimiento: hay un número que ya estaba en las notas.", "The dial opens this. There is no procedure: there is a number that was already in the notes.", "Диск открывает это. Процедуры нет: есть число, которое уже было в заметках.")}</p>;
}

function Creditos({ locale }: { locale: Locale }) {
  return (
    <div className="credits">
      <p>FERRAN.LOG</p>
      <p>IBM Plex Mono · Syne · Astro</p>
      <p>{load().ngplus ? "NEW GAME+" : rankLabel(locale, rankOf(load().xp))}</p>
      <p>[{xpBar(load().xp)}]</p>
    </div>
  );
}

function Tienda({ locale }: { locale: Locale }) {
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
        {say(locale, "Sombrero para la calavera (30)", "Hat for the skull (30)", "Шляпа для черепа (30)")}
      </button>
    </div>
  );
}
