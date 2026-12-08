import { useState } from "react";

const MAX = 200_000;

function isMarkdown(file: File) {
  return /\.(md|markdown)$/i.test(file.name);
}

export default function PublishPost({ locale }: { locale: "es" | "en" }) {
  const es = locale === "es";
  const [drag, setDrag] = useState(false);
  const [message, setMessage] = useState("");
  const [failed, setFailed] = useState(false);
  const [busy, setBusy] = useState(false);

  async function publish(files: FileList | File[]) {
    const list = [...files].filter(isMarkdown);
    if (!list.length) {
      setFailed(true);
      setMessage(es ? "Solo entra un .md." : "Only a .md file gets in.");
      return;
    }
    if (list.some((file) => file.size > MAX)) {
      setFailed(true);
      setMessage(es ? "Ese archivo pesa más de 200 KB." : "That file is over 200 KB.");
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
          setMessage(payload?.error || (es ? "No se guardó." : "It was not saved."));
          setBusy(false);
          return;
        }
        lastHref = payload?.href || lastHref;
      }
    } catch {
      setFailed(true);
      setMessage(es ? "El servidor de desarrollo no contestó." : "The dev server did not answer.");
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
        <p>{es ? "Publicar en el blog" : "Publish to the blog"}</p>
        <p className="publish-hint">
          {es
            ? `El archivo se guarda en src/content/posts/${locale} y entra en esta lista.`
            : `The file is saved in src/content/posts/${locale} and joins this list.`}
        </p>
        {message && <p className={failed ? "note-pad-error" : "publish-hint"} role={failed ? "alert" : "status"}>{message}</p>}
      </div>
      <label className={busy ? "hit is-busy" : "hit"}>
        {busy ? (es ? "Guardando" : "Saving") : (es ? "Subir .md" : "Upload .md")}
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
