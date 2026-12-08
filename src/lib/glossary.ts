import type { Locale } from "../i18n/locales";

export type Gloss = { term: string; def: string };

export const glossary: Record<Locale, Gloss[]> = {
  es: [
    { term: "alcance", def: "La lista de lo que sí se puede probar y de lo que se deja fuera." },
    { term: "reporte", def: "El informe que nombra el efecto. El cómo se queda en privado." },
    { term: "IDOR", def: "Un identificador enseña el objeto de otra persona porque nadie comprobó la cuenta." },
    { term: "SSRF", def: "El servidor hace un recado hacia un destino que eligió quien llama." },
    { term: "SQLi", def: "Un dato se mezcla con la consulta en vez de quedarse como dato." },
    { term: "XSS", def: "Un texto que la página trata como si fuera parte de ella." },
    { term: "recon", def: "Mirar qué responde, antes de cambiar nada." },
    { term: "auth", def: "Quién entra, y qué sesión sigue viva cuando ya no debería." },
    { term: "privilegio", def: "Una cuenta baja alcanza una acción que era de una cuenta alta." },
    { term: "privacidad", def: "Lo que puede vivir en esta máquina no sale de esta máquina." },
  ],
  en: [
    { term: "scope", def: "The list of what may be tested and what stays out." },
    { term: "report", def: "The write-up that names the effect. The how stays private." },
    { term: "IDOR", def: "An identifier shows someone else's object because the account was never checked." },
    { term: "SSRF", def: "The server runs an errand to a destination the caller chose." },
    { term: "SQLi", def: "A value gets mixed into the query instead of staying a value." },
    { term: "XSS", def: "Text that the page treats as part of itself." },
    { term: "recon", def: "Look at what answers, before changing anything." },
    { term: "auth", def: "Who gets in, and which session stays alive after it should not." },
    { term: "privilege", def: "A low account reaches an action that belonged to a high account." },
    { term: "privacy", def: "What can live on this machine does not leave this machine." },
  ],
};
