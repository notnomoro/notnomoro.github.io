import { useState } from "react";
import { say, type Locale } from "../../i18n/locales";

const MAX = 200_000;

function isMarkdown(file: File) {
  return /\.(md|markdown)$/i.test(file.name);
}

export default function PublishPost({ locale }: { locale: Locale }) {
  const line = (es: string, en: string, ru: string) => say(locale, es, en, ru);
  const [drag, setDrag] = useState(false);
  const [message, setMessage] = useState("");
  const [failed, setFailed] = useState(false);
  const [busy, setBusy] = useState(false);

  async function publish(files: FileList | File[]) {
    const list = [...files].filter(isMarkdown);
    if (!list.length) {
      setFailed(true);
      setMessage(line("Solo entra un .md.", "Only a .md file gets in.", "Заходит только .md."));
      return;
    }
    if (list.some((file) => file.size > MAX)) {
      setFailed(true);
      setMessage(line("Ese archivo pesa más de 200 KB.", "That file is over 200 KB.", "Этот файл тяжелее 200 КБ."));
      return;
    }
    setBusy(true);
    setFailed(false);
    setMessage("");
    let lastHref = "";
    try {
      for (const file of list) {
        const response = await fetch("/api/publish-post", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ locale, name: file.name, source: await file.text() }),
        });
        const payload = (await response.json().catch(() => null)) as { error?: string; href?: string } | null;
        if (!response.ok) {
          setFailed(true);
          setMessage(payload?.error || line("No se guardó.", "It was not saved.", "Не сохранилось."));
          setBusy(false);
          return;
        }
        lastHref = payload?.href || lastHref;
      }
    } catch {
      setFailed(true);
      setMessage(line("El servidor de desarrollo no contestó.", "The dev server did not answer.", "Сервер разработки не ответил."));
      setBusy(false);
      return;
    }
    window.location.assign(lastHref || window.location.pathname);
  }

  return (
    <form
      className={drag ? "publish-post is-drag" : "publish-post"}
      onSubmit={(event) => event.preventDefault()}
      onDragOver={(event) => {
        event.preventDefault();
        setDrag(true);
      }}
      onDragLeave={() => setDrag(false)}
      onDrop={(event) => {
        event.preventDefault();
        setDrag(false);
        if (event.dataTransfer.files.length) void publish(event.dataTransfer.files);
      }}
    >
      <div>
        <p>{line("Publicar en el blog", "Publish to the blog", "Опубликовать в блоге")}</p>
        <p className="publish-hint">
          {line(
            `El archivo se guarda en src/content/posts/${locale} y entra en esta lista.`,
            `The file is saved in src/content/posts/${locale} and joins this list.`,
            `Файл сохраняется в src/content/posts/${locale} и попадает в этот список.`,
          )}
        </p>
        {message && <p className={failed ? "note-pad-error" : "publish-hint"} role={failed ? "alert" : "status"}>{message}</p>}
      </div>
      <label className={busy ? "hit is-busy" : "hit"}>
        {busy ? line("Guardando", "Saving", "Сохраняю") : line("Subir .md", "Upload .md", "Загрузить .md")}
        <input
          className="file-input"
          type="file"
          accept=".md,.markdown,text/markdown"
          multiple
          disabled={busy}
          onChange={(event) => {
            const chosen = event.target.files;
            if (chosen?.length) void publish(chosen);
            event.target.value = "";
          }}
        />
      </label>
    </form>
  );
}
